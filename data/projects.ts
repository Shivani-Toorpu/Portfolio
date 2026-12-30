export const projects = [
  {
    title: 'AI GitHub Repository Assistant',
    repo: 'ai-github-repo-assistant',
    live: 'https://ai-app-repo-assistant.streamlit.app/',
    tags: ['Python', 'LangGraph', 'FAISS', 'Streamlit'],
    description:
      'Ask a question about a public repository and trace the answer back to the source. The assistant searches code, inspects files and reviews commits to generate a downloadable README.',
    accent: '#a682ff',
    preview: '/images/assistant.png',
  },
  {
    title: 'QuickRoute',
    repo: 'Quickroute',
    live: 'https://quickroute-gj15.onrender.com/',
    tags: ['C#', 'ASP.NET Core', 'PostgreSQL', 'Docker'],
    description:
      'A URL shortener with expiring links, custom aliases and click analytics. In local k6 tests with 50 virtual users and 10,000 URLs, caching cut p95 redirect latency by 29%.',
    accent: '#5cbcff',
    preview: '/images/quickroute.jpg',
  },
  {
    title: 'HealthBook',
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
    repo: 'FakeBuster',
    live: 'https://fakebuster-tpes.onrender.com/',
    tags: ['Python', 'Groq', 'Tavily', 'Streamlit'],
    description:
      'Check a news claim against passages from the web. FakeBuster shows the quoted evidence and explains its verdict in English, Hindi, Telugu or Tamil.',
    accent: '#ef91d0',
    preview: '/images/fakebuster.jpeg',
  },
  {
    title: 'Sorting Algorithm Analyzer',
    repo: 'Sorting-Algo-Analyzer-CPP',
    live: 'https://sorting-algo-analyzer-cpp.vercel.app',
    tags: ['C++', 'STL', 'React'],
    description:
      'Step through five sorting algorithms and see each comparison and swap. A C++ benchmarking engine lets you compare the cost of different approaches.',
    accent: '#aca0ff',
    preview: '/images/analyzer.png',
  },
] as const;
