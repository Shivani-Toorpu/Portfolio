export const projects = [
  {
    title: 'AI GitHub Repository Assistant',
    problem:
      'Reading an unfamiliar codebase can mean opening dozens of files just to find a starting point.',
    decision:
      'MiniLM embeddings and a FAISS index narrow the search to relevant snippets. LangGraph tools inspect files and commits, and source references let the reader check the answer.',
    repo: 'ai-github-repo-assistant',
    live: 'https://ai-app-repo-assistant.streamlit.app/',
    tags: ['Python', 'LangGraph', 'FAISS', 'Streamlit'],
    description:
      'Ask a question about a public repository and trace the answer back to the source. The assistant searches code, inspects files and reviews commits to generate a downloadable README.',
    accent: '#a682ff',
    preview: '/images/repo-assistant.png',
  },
  {
    title: 'QuickRoute',
    problem:
      'A popular short link can send the same lookup to the database thousands of times.',
    decision:
      'I used Base62 IDs and a cache-aside strategy with IMemoryCache. Local tests reached 1,900+ requests per second. With traffic concentrated on popular links, destination lookups fell by 90%.',
    repo: 'Quickroute',
    live: 'https://quickroute-gj15.onrender.com/',
    tags: ['C#', 'ASP.NET Core', 'PostgreSQL', 'Docker'],
    description:
      'A URL shortener with expiring links, custom aliases and click analytics. In local k6 tests with 50 virtual users and 10,000 URLs, caching cut p95 redirect latency by 29%.',
    accent: '#5cbcff',
    preview: '/images/quickroute.png',
  },
  {
    title: 'HealthBook',
    problem:
      'Two patients can see the same free slot before either request finishes.',
    decision:
      'The API generates slots around breaks, days off and consultation lengths. The database enforces uniqueness even if a user submits a stale booking form.',
    repo: 'Healthcare-Booking-System',
    live: 'https://healthbook-gamma.vercel.app/',
    tags: ['TypeScript', 'React', 'Node.js', 'MongoDB'],
    description:
      'Patients can find a doctor and reschedule visits around real availability. MongoDB transactions and unique indexes prevent two people from booking the same slot.',
    accent: '#5fe6ce',
    preview: '/images/healthbook.png',
  },
  {
    title: 'FakeBuster',
    problem:
      'Readers need a way to check a verdict, especially when relevant evidence appears in another language.',
    decision:
      'The interface pairs the explanation with quoted search passages. Readers can compare the two and choose the language of the explanation.',
    repo: 'FakeBuster',
    live: 'https://fakebuster-tpes.onrender.com/',
    tags: ['Python', 'Groq', 'Tavily', 'Streamlit'],
    description:
      'Check a news claim against passages from the web. FakeBuster shows the quoted evidence and explains its verdict in English, Hindi, Telugu or Tamil.',
    accent: '#ef91d0',
    preview: '/images/fakebuster.png',
  },
  {
    title: 'Sorting Algorithm Analyzer',
    problem:
      'A runtime measurement alone does not show why two algorithms perform differently.',
    decision:
      'I separated the C++ benchmark from the React animation. That lets people pause and inspect a swap without confusing playback speed with execution time.',
    repo: 'Sorting-Algo-Analyzer-CPP',
    live: 'https://sorting-algo-analyzer-cpp.vercel.app',
    tags: ['C++', 'STL', 'React'],
    description:
      'Step through five sorting algorithms and see each comparison and swap. A C++ benchmarking engine lets you compare the cost of different approaches.',
    accent: '#f6be68',
    preview: '/images/analyzer.png',
  },
] as const;
