import type { IconType } from 'react-icons';
import { FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa';

export const contact = {
  email: 'toorpushivani@gmail.com',
  heading: "Let's talk.",
  tagline: 'Open to software engineering roles in Hyderabad.',
  intro:
    'Have an opportunity in mind or a question about my work? Send me a message.',
  socials: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/shivani-toorpu/',
      icon: FaLinkedinIn,
    },
    {
      label: 'GitHub',
      href: 'https://github.com/Shivani-Toorpu',
      icon: FaGithub,
    },
    {
      label: 'Email',
      href: 'mailto:toorpushivani@gmail.com',
      icon: FaEnvelope,
    },
  ] as { label: string; href: string; icon: IconType }[],
};
