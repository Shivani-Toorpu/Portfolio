import Image from 'next/image';
import { about } from '@/data/about';
import { Film, Gamepad2, Tv } from 'lucide-react';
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
    title: 'Shadow Fight 2',
    href: 'https://shadowfight2.com/',
    art: <span aria-hidden="true" className="shadow-fight-cover" />,
  },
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
export default function Leisure() {
  return (
    <>
      <CardFan
        kind="series"
        label="Series"
        items={shows}
        icon={<Tv size={17} aria-hidden="true" />}
      />
      <CardFan
        kind="cinema"
        label="Movies"
        items={movies}
        icon={<Film size={17} aria-hidden="true" />}
      />
      <CardFan
        kind="game"
        label="Games"
        items={games}
        initial={0}
        icon={<Gamepad2 size={17} aria-hidden="true" />}
      />
      <div className="writing">
        <small>Hobbies</small>
        <h3>Journaling</h3>
        <Image
          className="notebook"
          src="/images/plum-journal.png"
          width={480}
          height={480}
          sizes="(max-width:700px) 76vw, 310px"
          alt="Plum bullet journal with handwritten Ideas, Memories and Goals tabs"
        />
      </div>
    </>
  );
}
