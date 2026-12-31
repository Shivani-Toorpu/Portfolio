import DeskTiles from './DeskTiles';
import Bookshelf from './Bookshelf';
import Journal from './Journal';
import { about } from '@/data/about';
import { Film, Gamepad2, Quote } from 'lucide-react';
import CardFan from './CardFan';
const movies = [
  ['12 Angry Men', 'jury'],
  ['Dhurandhar: The Revenge', 'dhurandhar'],
  ['Wake Up Dead Man: A Knives Out Mystery', 'wake-up'],
  ['The Godfather', 'godfather'],
  ['The Dark Knight', 'dark-knight'],
].map(([title, file]) => ({ title, src: '/images/' + file + '.jpg' }));

const shows = [
  about.pastimes[0],
  { title: 'Wednesday', src: '/images/wednesday-season-one.jpg' },
  { title: 'Panchayat', src: '/images/panchayat.jpg' },
];
const rows = [
  '530070000',
  '600195000',
  '098000060',
  '800060003',
  '400803001',
  '700020006',
  '060000280',
  '000419005',
  '000080079',
];

const games = [
  about.pastimes[1],
  {
    title: 'Sudoku.com',
    href: 'https://sudoku.com/',
    art: (
      <span className="phone" aria-hidden="true">
        <strong>Sudoku.com</strong>
        <span className="board">
          {rows
            .join('')
            .split('')
            .map((n, i) => (
              <i key={i}>{n === '0' ? '' : n}</i>
            ))}
        </span>
        <span className="digits">1 2 3 4 5 6 7 8 9</span>
      </span>
    ),
  },
];
const goals = [
  'Land a job with a good pay',
  'Reduce screen time',
  'Get into shape',
  'Read 10 pages a day',
  'Workout 4x a week',
  'Cheat meal once a month',
  'Manage your money',
];
const quotes = [
  [
    'If you fall upholding Dharma, you will attain heaven. If you are victorious, the world is yours. So rise, O Arjuna, and prepare yourself for battle.',
    'Bhagavad Gita',
  ],
  [
    'The magic you’re looking for is in the work you’re avoiding.',
    'Dipen Parmar',
  ],
  [
    'The definition of hell is when, on your last day on Earth, the person you became meets the person you could have become.',
    'Dan Sullivan',
  ],
];

export default function Leisure() {
  return (
    <>
      <CardFan
        kind="cinema"
        label="What I watch"
        items={[...movies, ...shows]}
        icon={<Film size={17} aria-hidden="true" />}
      />
      <Bookshelf />
      <Journal />
      <div className="resolutions">
        <div className="sticky-paper">
          <h3>7 Resolutions for 2027</h3>
          <ul>
            {goals.map((goal) => (
              <li key={goal}>{goal}</li>
            ))}
          </ul>
        </div>
      </div>
      <aside className="thoughts">
        <small>
          <Quote size={16} aria-hidden="true" /> Quotes that make me think
        </small>
        {quotes.map(([text, author]) => (
          <blockquote key={author}>
            <p>“{text}”</p>
            <cite>— {author}</cite>
          </blockquote>
        ))}
      </aside>
      <CardFan
        kind="game"
        label="What I play"
        items={games}
        icon={<Gamepad2 size={17} aria-hidden="true" />}
      />
      <DeskTiles />
    </>
  );
}
