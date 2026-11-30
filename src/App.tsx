import { useRef } from "react";
import { contact, person, projects, skills } from "./content";
import { linkProps } from "./links";
import { Scene } from "./Scene";

export function App() {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className="site-header">
        <a className="wordmark" href="#top">
          {person.name}
        </a>
        <nav aria-label="Sections">
          <ul>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#work">Work</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
      </header>
      <main id="content">
        <section
          className="hero"
          id="top"
          aria-labelledby="name"
          ref={heroRef}>
          <Scene target={heroRef} />
          <div className="hero-copy">
            <div>
              <p className="eyebrow">
                {person.role}, {person.place}
              </p>
              <h1 id="name">{person.name}</h1>
              <p className="lede">{person.summary}</p>
              <p className="actions">
                <a className="button" href={`mailto:${person.email}`}>
                  Email
                </a>
                <a className="button button-quiet" href="https://ingre.vercel.app/">
                  ingré
                </a>
              </p>
            </div>
            <img
              className="portrait"
              src="/avatar.png"
              width="512"
              height="512"
              alt="Leo Wong"
            />
          </div>
        </section>

        <section id="about" aria-labelledby="about-heading">
          <h2 id="about-heading">About</h2>
          <p>
            An iPhone app and an Android app are in progress. They will use the
            same recipes as the website.
          </p>
          <h3>Web</h3>
          <ul className="tags">
            {skills.web.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
          <h3>In progress</h3>
          <ul className="tags">
            {skills.inProgress.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>

        <section id="work" aria-labelledby="work-heading">
          <h2 id="work-heading">Work</h2>
          {projects.map((project) => (
            <article key={project.name} aria-labelledby={`${slug(project.name)}-heading`}>
              <h3 id={`${slug(project.name)}-heading`}>{project.name}</h3>
              <p>{project.summary}</p>
              <p>{project.detail}</p>
              <dl>
                {project.facts.map((fact) => (
                  <div key={fact.term}>
                    <dt>{fact.term}</dt>
                    <dd>
                      {fact.href !== undefined ? (
                        <a href={fact.href} {...linkProps(fact.href)}>
                          {fact.detail}
                        </a>
                      ) : (
                        fact.detail
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <ul className="links">
                {project.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} {...linkProps(link.href)}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section id="contact" aria-labelledby="contact-heading">
          <h2 id="contact-heading">Contact</h2>
          <ul className="links">
            {contact.map((link) => (
              <li key={link.href}>
                <a href={link.href} {...linkProps(link.href)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer>
        <p>
          {person.name}. {person.place}.
        </p>
      </footer>
    </>
  );
}

function slug(name: string): string {
  return name
    .normalize("NFKD")
    .replace(/[^\w]+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
}
