import { Badge } from '@particle-academy/react-fancy/badge'
import { Timeline } from '@particle-academy/react-fancy/timeline'
import { Tags } from '@/components/Tag/Tag'
import { BentoCard } from '../BentoCard'

interface Job {
    title: string
    company: string
    period: string
    description: string[]
    skills: string[]
    achievements: string[]
}

const jobs: Job[] = [
    {
        title: 'Senior Full-stack Engineer',
        company: 'Apple Japan',
        period: 'May 2026 – Present',
        description: [
            'Full-stack web application development using Python/React',
            'Improve the company’s internal services',
            'Integration of AI agents into internal product development ',
        ],
        skills: ["Python", "React", "FastAPI", "MongoSQL", "RMQ", "MCP", "AI"],
        achievements: [
            'Migrating a legacy backend services using modern FastAPI and Pydantic.',
            'Redesign of the project`s frontend and migration to modern React with tanstack/react-query and TailwindCSS',
            'Designed and implemented many (MCP) servers',
            'Integrated AI-assisted workflows into development processes'
        ],
    },
    {
        title: 'Senior Full-stack Engineer',
        company: 'Honki-mode Co., Ltd.',
        period: 'May 2024 – May 2026',
        description: [
            'Full-stack web application development using Python/React',
            'Backend development for POS applications',
            'Front-end development for check-in/check-out services',
        ],
        skills: ["Python", "React", "FastAPI", "Django", "AWS", "PostgreSQL", "RMQ"],
        achievements: [
            'Designed the overall application architecture for the POS service, including AWS deployment architecture',
            'Developed backend services and a PWA check-in/check-out application with an offline-first focus',
            'Collaborated with team to optimize synchronization and data reliability in low-connectivity environments',
        ],
    },
    {
        title: 'Middle Back-end Developer (Python/C)',
        company: 'LLC Telezon',
        period: 'January 2021 – May 2024',
        description: [
            'Back-end and front-end development based on REST microservice architecture (DRF/React)',
            'Database maintenance and administration (Firebird, PostgreSQL)',
            'Billing administration and development of billing components in C',
            'Deploying and configuring Linux OS on servers',
        ],
        skills: ["Python", "React", "FastAPI", "Django", "PostgreSQL", "RMQ"],
        achievements: [
            'Created website and integrated it with billing systems and Fusion PBX',
            'Created integrations CRM with FreeSWITCH (FusionPBX)',
        ],
    },
    {
        title: 'Junior Python Back-end Developer',
        company: 'PJSC Polyus',
        period: 'May 2019 – December 2020',
        description: [
            'Developed Python applications for creating and editing LinkOne e-catalogs',
            'Supported and improved functionality of LinkOne e-catalogs web server',
        ],
        skills: ["Python", "Pandas", "QT5", "LinkOne"],
        achievements: [
            'Developed the LinkOne catalog reverse conversion algorithm and implemented it in a full-featured e-catalogs editor',
        ],
    },
    {
        title: 'Junior Data Scientist',
        company: 'SNMG',
        period: 'February 2016 – May 2019',
        description: [
            'Data science and analytics',
        ],
        skills: ["Python", "Pandas"],
        achievements: [
            'Automated main processes of the reporting activities of the analytical department using Python',
        ],
    },
]

const JobPoint = ({ job, current }: { job: Job, current: boolean }) => {
    return (
        <article className="job">
            <div className="job-header">
                <div>
                    <h3>{job.title}</h3>
                    <p className="job-company">{job.company}</p>
                </div>
                <p className="job-period">
                    {job.period}
                    {current && <Badge className="bento-badge bento-badge-current" color="brand">Current</Badge>}
                </p>
            </div>
            <div className="job-details">
                <ul className="job-list">
                    {job.description.map(item => <li key={item}>{item}</li>)}
                </ul>
                <Tags names={job.skills} />
            </div>
            <div className="job-achievements">
                <h4 className="eyebrow">Key Achievements</h4>
                <ul className="job-list">
                    {job.achievements.map(item => <li key={item}>{item}</li>)}
                </ul>
            </div>
        </article>
    )
}

export const Experience = () => {
    return (
        <section id="experience" aria-labelledby="experience-title" tabIndex={-1}>
            <BentoCard>
                <div className="section-heading">
                    <p className="eyebrow">Career Path</p>
                    <h2 id="experience-title">Professional Experience</h2>
                </div>
                <Timeline animated={false} className="career-timeline">
                    {jobs.map(job => {
                        const current = job.period.endsWith('Present')
                        return (
                            <Timeline.Item key={job.company} color={current ? 'brand' : 'zinc'}>
                                <JobPoint job={job} current={current} />
                            </Timeline.Item>
                        )
                    })}
                </Timeline>
            </BentoCard>
        </section>
    )
}
