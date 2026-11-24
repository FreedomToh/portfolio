import fs from "node:fs/promises";
import path from "node:path";
import {execFileSync} from "node:child_process";
import {randomUUID} from "node:crypto";
import {S3Client, PutObjectCommand} from "@aws-sdk/client-s3";
import {CloudFrontClient, CreateInvalidationCommand} from "@aws-sdk/client-cloudfront";
import dotenv from "dotenv";
import mime from "mime";

const root = path.resolve(import.meta.dirname, "..");
const mode = process.argv.find(arg => arg.startsWith("--mode="))?.slice("--mode=".length) || "production";
const env = {...process.env};
dotenv.config({
    path: [`.env.${mode}.local`, `.env.${mode}`, ".env.local", ".env"].map(file => path.join(root, file)),
    processEnv: env,
    quiet: true,
});

const region = env.AWS_REGION || "ap-northeast-1";
const bucket = env.S3_BUCKET;
const distributionId = env.CF_DISTRIBUTION_ID;
const outDir = path.resolve(root, env.BUILD_DIR || "dist");
const dryRun = env.DRY_RUN?.toLowerCase() === "true";
const indexKey = "index.html";

async function* walk(dir) {
    for (const entry of await fs.readdir(dir, {withFileTypes: true})) {
        const file = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            yield* walk(file);
        } else if (entry.isFile()) {
            yield file;
        }
    }
}

function build() {
    const options = {cwd: root, stdio: "inherit"};
    execFileSync(process.execPath, [path.join(root, "node_modules/typescript/bin/tsc"), "-b"], options);
    execFileSync(process.execPath, [
        path.join(root, "node_modules/vite/bin/vite.js"), "build",
        "--mode", mode, "--outDir", outDir,
    ], options);
}

async function main() {
    if (!dryRun && (!bucket || !distributionId)) {
        throw new Error("S3_BUCKET and CF_DISTRIBUTION_ID are required.");
    }

    build();
    const files = new Map();
    for await (const file of walk(outDir)) {
        files.set(path.relative(outDir, file).split(path.sep).join("/"), file);
    }
    if (!files.has(indexKey)) {
        throw new Error(`Missing ${indexKey} in ${outDir}`);
    }

    const credentials = env.AWS_ACCESS_KEY_ID && env.AWS_SECRET_ACCESS_KEY ? {
        accessKeyId: env.AWS_ACCESS_KEY_ID,
        secretAccessKey: env.AWS_SECRET_ACCESS_KEY,
        sessionToken: env.AWS_SESSION_TOKEN,
    } : undefined;
    const s3 = dryRun ? undefined : new S3Client({region, credentials});
    const keys = [...files.keys()].filter(key => key !== indexKey);
    keys.push(indexKey);
    for (const key of keys) {
        const body = await fs.readFile(files.get(key));
        const contentType = key.endsWith(".webmanifest") ? "application/manifest+json" :
            mime.getType(key) || "application/octet-stream";
        const cacheControl = /^assets\/.+-[\w-]{8}\.[^/]+$/.test(key)
            ? "public, max-age=31536000, immutable"
            : "no-cache";
        if (dryRun) {
            console.log(`[deploy] DRY-RUN upload ${key} (${body.length} bytes)`);
            continue;
        }
        await s3.send(new PutObjectCommand({
            Bucket: bucket, Key: key, Body: body, ContentType: contentType, CacheControl: cacheControl,
        }));
        console.log(`[deploy] Uploaded ${key}`);
    }

    if (dryRun) {
        console.log("[deploy] DRY-RUN invalidate /*");
        return;
    }
    const cf = new CloudFrontClient({region: "us-east-1", credentials});
    await cf.send(new CreateInvalidationCommand({
        DistributionId: distributionId,
        InvalidationBatch: {
            CallerReference: randomUUID(),
            Paths: {Quantity: 1, Items: ["/*"]},
        },
    }));
    console.log("[deploy] CloudFront invalidation created.");
}

main().catch(error => {
    console.error("[deploy:error]", error.message);
    process.exitCode = 1;
});
