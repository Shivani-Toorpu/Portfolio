import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Space from '@/components/Space';
import About, { Introduction } from '@/components/About';
import Contact from '@/components/Contact';
import { ArrowUp } from 'lucide-react';
export default function Home() {
  return (
    <>
      <Space />
      <Navbar />
      <main>
        <Hero />
        <div className="wrap">
          <Introduction />
          <Projects />
          <About />
          <section id="contact">
            <Contact
              mailEnabled={Boolean(
                process.env.GMAIL_USER &&
                process.env.GMAIL_APP_PASSWORD &&
                process.env.CONTACT_TO
              )}
            />
          </section>
        </div>
      </main>
      <footer className="wrap">
        © 2026 Shivani Toorpu
        <a href="#home">
          Back to top <ArrowUp size={15} />
        </a>
      </footer>
    </>
  );
}
