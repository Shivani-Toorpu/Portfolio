# Shivani Toorpu · Developer Portfolio

[Live portfolio](https://portfolio-kohl-one-56.vercel.app/) · [Résumé](https://portfolio-kohl-one-56.vercel.app/resume.pdf) · [GitHub](https://github.com/Shivani-Toorpu)

I’m Shivani, a Computer Science and Engineering graduate specialising in AI and machine learning. This single-page portfolio brings together my software projects, internship experience, education, and a few things I enjoy away from the keyboard.

## Explore the site

- **Work** lets you switch between a grid and a list, enlarge project screenshots, and open each demo or repository.
- **Journey** covers my internship and education. Drag the rotating toolkit sphere to explore the technologies I use.
- **Beyond code** is a collection of books, films, games, and more. Open the spiral notebook to read a journal entry.
- **Contact** sends a message directly through Web3Forms.

The night sky uses the Canvas 2D API to draw stars, galaxies, and comets. The site adapts to smaller screens and respects reduced-motion preferences.

## Featured projects

| Project                                                                                      | What it does                                                                                        | Demo                                                                 |
| -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| [AI GitHub Repository Assistant](https://github.com/Shivani-Toorpu/ai-github-repo-assistant) | Answers questions about public repositories with references to the source code.                     | [Explore a repository](https://ai-app-repo-assistant.streamlit.app/) |
| [QuickRoute](https://github.com/Shivani-Toorpu/Quickroute)                                   | Creates short links with custom aliases, expiry dates, and click analytics.                         | [Shorten a link](https://quickroute-gj15.onrender.com/)              |
| [HealthBook](https://github.com/Shivani-Toorpu/Healthcare-Booking-System)                    | Lets patients find doctors and reschedule appointments while preventing double bookings.            | [Browse appointments](https://healthbook-gamma.vercel.app/)          |
| [FakeBuster](https://github.com/Shivani-Toorpu/FakeBuster)                                   | Checks news claims against web sources and explains the evidence in four languages.                 | [Check a claim](https://fakebuster-tpes.onrender.com/)               |
| [Sorting Algorithm Analyzer](https://github.com/Shivani-Toorpu/Sorting-Algo-Analyzer-CPP)    | Visualises five sorting algorithms step by step and compares their performance with C++ benchmarks. | [Compare algorithms](https://sorting-algo-analyzer-cpp.vercel.app/)  |

## Run locally

Use Node.js 24 and npm. The repository includes a lockfile for reproducible installs.

```bash
git clone https://github.com/Shivani-Toorpu/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). You can browse the portfolio without setting environment variables.

### Configure the contact form

**Before submitting a test message from a fork**, set your own [Web3Forms](https://web3forms.com/) access key. If the key is missing or blank, [the form handler](lib/sendContact.ts) uses this portfolio’s public form ID and sends messages to the original inbox.

Copy [.env.example](.env.example) to `.env.local`, set the following value, and restart the development server.

```dotenv
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

The browser submits the form directly to Web3Forms. This public identifier is included in the client bundle. Keep private credentials out of `NEXT_PUBLIC_` variables.

### Commands

| Command          | Purpose                                      |
| ---------------- | -------------------------------------------- |
| `npm run dev`    | Start the development server                 |
| `npm run lint`   | Check the code with ESLint                   |
| `npm run build`  | Create a production build                    |
| `npm start`      | Serve the production build locally           |
| `npm run format` | Format the repository in place with Prettier |

## How the portfolio is built

The site uses Next.js 16 with the App Router, React 19, and TypeScript. Tailwind CSS and custom CSS handle layout and styling. CSS and the Web Animations API drive transitions, Lucide and React Icons supply icons, and Sonner displays form notifications.

| To update                               | Start here                                                                                                                         |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Section order and site metadata         | [app/page.tsx](app/page.tsx) and [app/layout.tsx](app/layout.tsx)                                                                  |
| Introduction, education, and experience | [components/About.tsx](components/About.tsx) and [data/about.ts](data/about.ts)                                                    |
| Projects, links, and screenshots        | [data/projects.ts](data/projects.ts) and [public/images](public/images)                                                            |
| Toolkit and coding activity             | [data/skills.ts](data/skills.ts), [components/Activity.tsx](components/Activity.tsx), and [data/activity.json](data/activity.json) |
| Animated sky                            | [components/Space.tsx](components/Space.tsx) and [components/celestial.ts](components/celestial.ts)                                |
| Contact details                         | [data/contact.ts](data/contact.ts)                                                                                                 |
| Résumé                                  | Replace [public/resume.pdf](public/resume.pdf) with the new PDF using the same filename                                            |

## Deployment

This repository is connected to Vercel. Pushing to `main` triggers a production deployment. [vercel.json](vercel.json) defines the install and build commands.

For a separate deployment, configure your Web3Forms key in the Vercel project before building. The optional `SITE_URL` variable sets the base URL for metadata. It defaults to the Vercel production URL when available and `http://localhost:3000` locally.
