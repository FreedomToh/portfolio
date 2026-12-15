import { StackImg } from '@/UI/svg/StackImg'
import { DisplayImg } from '@/UI/svg/DisplayImg'
import { BoxImg } from '@/UI/svg/BoxImg'
import { Tags } from '@/components/Tag/Tag'
import { BentoCard } from '../BentoCard'

const specialties = [
  { icon: StackImg, title: 'Architecture Design', detail: 'Designing scalable microservices and cloud-native solutions' },
  { icon: DisplayImg, title: 'Full-stack Development', detail: 'End-to-end web application development from concept to deployment' },
  { icon: BoxImg, title: 'Cloud & DevOps', detail: 'AWS infrastructure, Linux administration, and CI/CD pipelines' },
]
const portraitStack = ['Python', 'React', 'AWS', 'PostgreSQL', 'FastAPI', 'Django', 'AI', 'MCP']

export const About = () => (
  <section id="about" className="bento-grid about" aria-labelledby="about-title" tabIndex={-1}>
    <BentoCard className="bio">
      <div className="section-heading">
        <p className="eyebrow">About Me</p>
        <h2 id="about-title">Crafting Digital Solutions</h2>
      </div>
      <div className="bio-copy">
        <p>
          Full-stack engineer with <strong>10+ years of experience</strong> in backend
          and web application development using Python, FastAPI, Django REST Framework, and React.
        </p>
        <p>
          I specialize in microservices architecture, database design, and AWS deployment.
          My passion lies in building robust, scalable systems that solve real-world problems.
        </p>
        <p>
          Throughout my career, I've successfully designed and deployed full-scale POS
          and telecommunication web systems, always focusing on clean code,
          performance optimization, and user experience.
        </p>
      </div>
    </BentoCard>
    <BentoCard className="portrait">
      <img src={`${import.meta.env.BASE_URL}cover-photo.jpg`} width="371" height="412" alt="Portrait of Anton Rodin" />
      <Tags names={portraitStack} />
    </BentoCard>
    {specialties.map(({ icon: Icon, title, detail }) => (
      <BentoCard className="specialty" key={title}>
        <div className="tile-heading">
          <span className="tile-icon" aria-hidden="true"><Icon /></span>
          <h3>{title}</h3>
        </div>
        <p>{detail}</p>
      </BentoCard>
    ))}
  </section>
)
