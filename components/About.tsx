import Image from 'next/image';
import { about } from '@/data/about';
import { hero } from '@/data/hero';
import { ArrowUpRight } from 'lucide-react';
import Skills from './Skills';
function Links({ items }: { items: { href: string; label: string }[] }) {
  return (
    <div className="links">
      {items.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener">
          {l.label}
          <ArrowUpRight size={15} />
        </a>
      ))}
    </div>
  );
}
export default function About() {
  const { publication, education, experience, pastimes, certifications } =
    about;
  return (
    <>
      <section id="research">
        <h2>
          Published research<span>.</span>
        </h2>
        <div className="paper">
          <small>IEEE Xplore · ICICNCT 2025</small>
          <h3>{publication.title}</h3>
          <p>{publication.venue}</p>
          <Links items={publication.links} />
        </div>
      </section>
      <section id="experience">
        <h2>
          Experience & education<span>.</span>
        </h2>
        <div className="timeline">
          <div>
            <small>Jan – Mar 2025 · Remote</small>
            <h3>{experience.role} Intern</h3>
            <strong>{experience.company}</strong>
            <p>
              In my third year, I built MERN apps at Innomatics. I managed form
              state, API calls and errors in React, and built REST APIs with
              Node.js, Express and MongoDB. I used JWT authentication to protect
              user sessions.
            </p>
            <p>
              I worked with teammates on GitHub, reviewed code and documented
              the apps. I also fixed bugs, improved performance and deployed
              production builds to Vercel.
            </p>
            <Links items={experience.links} />
          </div>
          <div>
            <small>{education.dates}</small>
            <h3>{education.degree}</h3>
            <strong>{education.college}</strong>
            <p>
              Four years at Vardhaman took me from the basics of programming to
              deep learning and natural language processing labs. Between
              classes and project deadlines, there was always something
              happening on campus, from coding clubs to cultural events.
            </p>
            <p>CGPA 8.69 / 10</p>
            <Links items={education.links} />
          </div>
        </div>
        <Skills />
        <div className="practice">
          <strong>400+ problems solved on LeetCode</strong>
          <Links
            items={[
              {
                label: 'LeetCode',
                href: 'https://leetcode.com/u/Shivani_Toorpu/',
              },
              {
                label: 'CodeChef',
                href: 'https://www.codechef.com/users/shivani_toorpu',
              },
              {
                label: 'HackerRank',
                href: 'https://www.hackerrank.com/profile/Toorpu_Shivani',
              },
            ]}
          />
        </div>
        <details>
          <summary>Certifications</summary>
          {certifications.map((c) => (
            <p key={c}>{c}</p>
          ))}
        </details>
      </section>
      <section id="beyond">
        <h2>
          Beyond code<span>.</span>
        </h2>
        <div className="bento">
          {pastimes.map(({ kind, title, src }) => (
            <figure key={kind} className={kind.toLowerCase()}>
              <Image alt="" src={src} width={280} height={370} />
              <figcaption>
                <small>
                  {kind === 'Book'
                    ? 'On my bookshelf'
                    : kind === 'Series'
                      ? 'On screen'
                      : 'Game of choice'}
                </small>
                <h3>{title}</h3>
              </figcaption>
            </figure>
          ))}
          <div className="city">
            <small>Home base</small>
            <h3>Hyderabad</h3>
            <span>17.39° N　78.49° E</span>
            <div className="pin" />
          </div>
          <blockquote>
            <small>A reminder</small>
            <p>
              “The magic you’re looking for is in the work you’re avoiding.”
            </p>
            <cite>Dipen Parmar</cite>
          </blockquote>
        </div>
      </section>
    </>
  );
}
export function Introduction() {
  return (
    <section id="about" className="bio">
      <div>
        <h2>
          About me<span>.</span>
        </h2>
        <p>
          I graduated in May 2026 with a B.Tech in Computer Science and
          Engineering, specialising in AI and machine learning. In my third
          year, I got my first taste of full-stack development at Innomatics
          Research Labs.
        </p>
        <p>
          I like questions that start small. What happens if two patients book
          the same slot? How do you find one function in an unfamiliar codebase?
          Those questions became HealthBook and my GitHub repository assistant.
        </p>
      </div>
      <Image
        src={hero.photo}
        alt="Illustrated portrait of Shivani Toorpu"
        width={360}
        height={360}
      />
    </section>
  );
}
