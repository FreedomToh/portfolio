import type {JSX} from "react";
import { ServerIco } from '@/UI/svg/ServerIco.tsx'
import { MonitorIco } from '@/UI/svg/MonitorIco.tsx'
import { DatabaseIco } from '@/UI/svg/DatabaseIco.tsx'
import { CloudIco } from '@/UI/svg/CoudIco.tsx'
import { StackImg } from '@/UI/svg/StackImg.tsx';
import { ToolsIco } from '@/UI/svg/ToolsIco.tsx';
import { Tags } from '@/components/Tag/Tag'
import { BentoCard } from '../BentoCard'


interface SkillCategory {
  name: string
  icon: JSX.Element
  skills: string[]
}

const skillCategories: SkillCategory[] = [
  {
    name: 'Backend',
    icon: <ServerIco />,
    skills: ['Python', 'Django', 'Django REST Framework', 'FastAPI', 'C'],
  },
  {
    name: 'Frontend',
    icon: <MonitorIco />,
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML/CSS', 'PWA'],
  },
  {
    name: 'Databases',
    icon: <DatabaseIco />,
    skills: ['PostgreSQL', 'Firebird', 'Redis', 'SQL'],
  },
  {
    name: 'Cloud & DevOps',
    icon: <CloudIco />,
    skills: ['AWS', 'Docker', 'Linux', 'CI/CD', 'Nginx'],
  },
  {
    name: 'Architecture',
    icon: <StackImg />,
    skills: ['Microservices', 'REST API', 'System Design', 'Offline-first'],
  },
  {
    name: 'Tools & Other',
    icon: <ToolsIco />,
    skills: ['Git', 'FreeSWITCH', 'FusionPBX', 'Billing Systems', 'Data Science'],
  },
]

export const Skills = () => {
  return (
    <section id="skills" aria-labelledby="skills-title" tabIndex={-1}>
      <div className="section-heading">
        <p className="eyebrow">Tech Stack</p>
        <h2 id="skills-title">Skills & Technologies</h2>
      </div>
      <div className="bento-grid skills-grid">
        {skillCategories.map(category => (
          <BentoCard key={category.name} className="skill">
            <div className="tile-heading">
              <span className="tile-icon" aria-hidden="true">{category.icon}</span>
              <h3>{category.name}</h3>
            </div>
            <Tags names={category.skills} />
          </BentoCard>
        ))}
      </div>
    </section>
  )
}
