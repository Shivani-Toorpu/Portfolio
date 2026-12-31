import Credential from './Credential';
import Activity from './Activity';
import Leisure from './Leisure';
import BentoExtras from './BentoExtras';
import Bookshelf from './Bookshelf';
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
  const { publication, education, experience, certifications } = about;
  return (
    <>
      <section id="research">
        <small>03 / Research</small>
        <h2>
          From question to <em>paper.</em>
        </h2>
        <div className="paper">
          <div>
            <small>IEEE Xplore · ICICNCT 2025</small>
            <h3>Can readers check a claim in their own language?</h3>
            <p>
              With FakeBuster, I explored how a language model can explain a
              verdict while showing the web passages behind it. Readers can
              follow the evidence in English, Hindi, Telugu or Tamil.
            </p>
            <Links items={publication.links} />
          </div>
          <a href={publication.links[0].href} className="journal">
            <b>ICICNCT　/　2025</b>
            <strong>{publication.title}</strong>
            <span>{publication.venue}</span>
            <ArrowUpRight />
          </a>
        </div>
      </section>
      <section id="journey">
        <small>04 / Journey</small>
        <h2>
          Along the <em>way.</em>
        </h2>
        <div className="timeline">
          <details>
            <summary>
              <small>May 2026</small>
              <h3>Graduated in computer science</h3>
            </summary>
            <p>{education.degree} · CGPA 8.69 / 10</p>
          </details>
          <details>
            <summary>
              <small>2025</small>
              <h3>Published research on FakeBuster</h3>
            </summary>
            <Links items={publication.links} />
          </details>
          <details open>
            <summary>
              <Image width={44} height={44} src={experience.logo} alt="" />
              <small>Jan – Mar 2025 · Remote</small>
              <h3>{experience.role} Intern</h3>
              <strong>{experience.company}</strong>
            </summary>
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
          </details>
          <details open>
            <summary>
              <Image width={44} height={44} src={education.logo} alt="" />
              <small>{education.dates}</small>
              <h3>{education.degree}</h3>
              <strong>{education.college}</strong>
            </summary>
            <p>
              Four years at Vardhaman took me from the basics of programming to
              deep learning and natural language processing labs. Between
              classes and project deadlines, there was always something
              happening on campus, from coding clubs to cultural events.
            </p>

            <Links items={education.links} />
          </details>
        </div>
        <Skills />
        <div className="credentials">
          <h3>Certifications</h3>
          <ul>
            {certifications.map((certificate) => (
              <Credential key={certificate.href} {...certificate} />
            ))}
          </ul>
        </div>
      </section>
      <Activity />
      <section id="beyond">
        <small>06 / Off the clock</small>
        <h2>
          Beyond <em>code.</em>
        </h2>
        <div className="bento">
          <Bookshelf />
          <Leisure />
          <blockquote>
            <small>A reminder</small>
            <p>
              “The magic you’re looking for is in the work you’re avoiding.”
            </p>
            <cite>Dipen Parmar</cite>
          </blockquote>
          <BentoExtras />
        </div>
      </section>
    </>
  );
}
export function Introduction() {
  return (
    <section id="about" className="bio">
      <div>
        <small>01 / About me</small>
        <h2>
          My corner of the <em>universe.</em>
        </h2>
        <p>
          I graduated in May 2026 with a B.Tech in Computer Science and
          Engineering, specialising in AI and machine learning. In my third
          year, I got my first taste of full-stack development at Innomatics
          Research Labs.
        </p>
        <p>
          I keep a journal for the same reason I love a good mystery. Writing
          things down helps me spot details I missed the first time around. On
          quieter evenings, you’ll usually find me with a book or a Sudoku
          puzzle.
        </p>
      </div>
      <div className="portrait">
        <i aria-hidden="true">
          ✦<span>✧</span>
        </i>
        <Image
          src={hero.photo}
          alt="Illustrated portrait of Shivani Toorpu"
          width={360}
          height={360}
        />
      </div>
    </section>
  );
}
