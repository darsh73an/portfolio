import {
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Braces,
  ChevronDown,
  CircleCheck,
  CodeXml,
  Download,
  FileText,
  GraduationCap,
  Mail,
  PanelsTopLeft,
  Terminal,
} from "lucide-react";
import {
  coding,
  education,
  learning,
  profile,
  skillGroups,
} from "@/lib/portfolio";
import { BrandIcon, Monogram } from "./brand-icon";
import {
  CopyEmail,
  CopyrightYear,
  Counter,
  ResumePreview,
} from "./profile-interactions";
import { Card, CardLabel, ExternalLink, InlineLink } from "./ui";

export function Skills() {
  return (
    <section
      className="page-section"
      id="skills"
      aria-labelledby="skills-title"
      tabIndex={-1}
    >
      <header className="section-heading">
        <div>
          <span className="section-caption">
            <Braces size={16} aria-hidden="true" /> Tools & fundamentals
          </span>
          <h2 id="skills-title">
            Technical skills<span aria-hidden="true">.</span>
          </h2>
        </div>
      </header>
      <div className="skills-grid bento">
        <Card className="skills-card" aria-label="Skill categories">
          <div className="skill-groups">
            {skillGroups.map(({ name, skills }) => (
              <details key={name} open>
                <summary>
                  {name}
                  <ChevronDown aria-hidden="true" size={15} />
                </summary>
                <ul>
                  {skills.map((skill) => (
                    <li key={skill}>
                      <BrandIcon name={skill} size={15} />
                      {skill}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </Card>
        <Card className="learning-card" aria-labelledby="learning-title">
          <CardLabel icon={<BookOpen size={16} />}>Learning</CardLabel>
          <h3 id="learning-title">Currently exploring.</h3>
          <ul>
            {learning.map((item) => (
              <li key={item}>
                <CircleCheck size={16} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </Card>
        <Card className="coding-card" aria-labelledby="coding-title">
          <h3 id="coding-title">
            <CardLabel icon={<Terminal size={16} />}>Problem solving</CardLabel>
          </h3>
          <div className="coding-grid">
            {coding.map(({ id, stats }) => {
              const social = profile.socials.find(
                (platform) => platform.id === id,
              )!;
              return (
                <div className="coding-platform" key={id}>
                  <ExternalLink className="platform-link" href={social.url}>
                    <BrandIcon name={social.name} size={18} />
                    <span>{social.name}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </ExternalLink>
                  <dl>
                    {stats.map(({ label, value, suffix }) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>
                          <Counter value={value} suffix={suffix} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              );
            })}
          </div>
          <p className="snapshot-label">Resume snapshot</p>
        </Card>
        <Card className="education-card" aria-labelledby="education-title">
          <h3 id="education-title">
            <CardLabel icon={<GraduationCap size={16} />}>
              Education & certification
            </CardLabel>
          </h3>
          <div className="education-degree">
            <p className="education-period">
              {education.period} <span>·</span> {education.location}
            </p>
            <p className="degree-title">{education.degree}</p>
            <p>{education.field}</p>
            <p>{education.school}</p>
            <p className="education-grade">
              CGPA <strong>{education.grade}</strong>
            </p>
          </div>
          <div className="certification">
            <p>
              {education.certificate.issuer} · {education.certificate.date}
            </p>
            <InlineLink href={education.certificate.url}>
              {education.certificate.name}
            </InlineLink>
          </div>
        </Card>
        <Card className="resume-card" aria-labelledby="resume-title">
          <h3 id="resume-title">
            <CardLabel icon={<FileText size={16} />}>Resume</CardLabel>
          </h3>
          <ResumePreview />
          <div className="resume-links">
            <InlineLink href={profile.resume}>View PDF</InlineLink>
            <a
              className="inline-link"
              href={profile.resume}
              download="Darshan-R-Resume.pdf"
              aria-label="Download resume"
            >
              <Download size={15} aria-hidden="true" /> Download
            </a>
          </div>
        </Card>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <footer
      id="contact"
      className="contact-section page-section"
      aria-labelledby="contact-title"
      tabIndex={-1}
    >
      <Card className="contact-card">
        <div className="contact-heading">
          <CardLabel icon={<Mail size={16} />}>Contact</CardLabel>
          <h2 id="contact-title">{profile.contactHeading}</h2>
          <a className="contact-address" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
        <div className="contact-actions">
          <div className="contact-primary">
            <a
              className="button button-primary"
              href={`mailto:${profile.email}`}
              data-magnetic
            >
              <Mail size={16} aria-hidden="true" /> Email me{" "}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <CopyEmail />
          </div>
          <div className="contact-secondary">
            {profile.socials.slice(0, 2).map(({ id, name, url }) => (
              <ExternalLink className="small-button" key={id} href={url}>
                <BrandIcon name={name} size={15} />
                {name}
                <ArrowUpRight size={13} aria-hidden="true" />
              </ExternalLink>
            ))}
            <a
              className="small-button"
              href={profile.resume}
              download="Darshan-R-Resume.pdf"
              aria-label="Download resume from contact"
            >
              <Download size={15} aria-hidden="true" /> Resume
            </a>
          </div>
        </div>
      </Card>
      <div className="footer-inner">
        <div>
          <Monogram />
          <span>
            © <CopyrightYear initialYear={new Date().getFullYear()} />{" "}
            {profile.name}
          </span>
        </div>
        <a href="#home" className="back-top">
          Back to top <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

export function NotFoundContent() {
  return (
    <>
      <CardLabel icon={<PanelsTopLeft size={16} />}>404</CardLabel>
      <h1>
        Page not found<span aria-hidden="true">.</span>
      </h1>
      <p>The page may have moved or the address may be incorrect.</p>
      <CodeXml className="not-found-graphic" size={120} aria-hidden="true" />
    </>
  );
}
