import { BookOpen } from 'lucide-react';
import { about } from '@/data/about';
import CardFan from './CardFan';

export default function Bookshelf() {
  return (
    <CardFan
      kind="book"
      label="What I read"
      icon={<BookOpen size={17} aria-hidden="true" />}
      items={about.books}
    />
  );
}
