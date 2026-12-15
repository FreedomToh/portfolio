import { Badge } from '@particle-academy/react-fancy/badge'
import { Button } from '@particle-academy/react-fancy/button'
import { ArrowRight } from '@/UI/svg/ArrowRight'
import { BentoCard } from '../BentoCard'

export const BaseInfo = () => {
  return (
    <section className="bento-grid hero" aria-labelledby="portfolio-name">
      <BentoCard className="hero-intro">
        <p className="eyebrow">Hi, I’m</p>
        <h1 id="portfolio-name">Anton Rodin</h1>
        <p className="hero-role">Full-stack Engineer</p>
        <p className="hero-description">
          Building scalable web applications with 10+ years of experience
          in backend development, microservices architecture, and modern frontend technologies.
        </p>
        <div className="hero-actions">
          <Button className="bento-button bento-button-primary" color="brand" href="#contact">
            Get in touch <span aria-hidden="true"><ArrowRight /></span>
          </Button>
          <Button className="bento-button" href="#experience">
            View my work
          </Button>
        </div>
      </BentoCard>
      <BentoCard className="hero-tile">
        <p><strong className="metric">10+</strong> <span className="eyebrow">Years Experience</span></p>
      </BentoCard>
      <BentoCard className="hero-tile">
        <p className="eyebrow">Availability</p>
        <Badge className="bento-badge bento-badge-status" dot>Available for opportunities</Badge>
      </BentoCard>
      <BentoCard className="hero-tile">
        <p><strong className="metric">10+</strong> <span className="eyebrow">Projects Delivered</span></p>
      </BentoCard>
      <BentoCard className="hero-tile">
        <p className="eyebrow">Core stack</p>
        <p className="hero-stack">Python / React <span>AWS / Microservices</span></p>
      </BentoCard>
    </section>
  )
}
