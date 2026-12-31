'use client';

import { useState } from 'react';
import {
  Dice1,
  Dice2,
  Dice3,
  Dice4,
  Dice5,
  Dice6,
  RefreshCw,
} from 'lucide-react';

const faces = [Dice1, Dice2, Dice3, Dice4, Dice5, Dice6];
const prompts = [
  'What made you smile today?',
  'What would you try if you had a free afternoon?',
  'Which small win deserves more credit?',
  'What do you want to remember about this week?',
  'What are you looking forward to?',
];

export default function BentoExtras() {
  const [roll, setRoll] = useState(16);
  const [prompt, setPrompt] = useState(0);
  const first = Math.floor(roll / 6);
  const second = roll % 6;
  const Left = faces[first];
  const Right = faces[second];

  return (
    <>
      <button
        type="button"
        className="dice-tile"
        onClick={() => setRoll(Math.floor(Math.random() * 36))}
      >
        <small>Roll the dice</small>
        <span key={roll} aria-hidden="true">
          <Left />
          <Right />
        </span>
        <span className="sr-only" aria-live="polite">
          {first + 1} and {second + 1}
        </span>
      </button>
      <button
        type="button"
        className="prompt-tile"
        onClick={() => setPrompt((prompt + 1) % prompts.length)}
      >
        <span>
          <small>Journal prompt</small>
          <span aria-live="polite">{prompts[prompt]}</span>
        </span>
        <RefreshCw aria-hidden="true" />
        <span className="sr-only">Next prompt</span>
      </button>
    </>
  );
}
