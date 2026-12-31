'use client';

import { useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';

const pips = [
  [5],
  [1, 9],
  [1, 5, 9],
  [1, 3, 7, 9],
  [1, 3, 5, 7, 9],
  [1, 3, 4, 6, 7, 9],
];
// Faces are paired across the cube, so opposing values sum to seven.
const orientations = [
  [0, 0],
  [0, 90],
  [90, 0],
  [-90, 0],
  [0, -90],
  [0, 180],
];
function pose(value: number, side: number, turns = 0) {
  const [x, y] = orientations[value];
  return (
    'rotateZ(' +
    (side * 11 + turns * side * 180) +
    'deg) rotateX(' +
    (18 + turns * 360) +
    'deg) rotateY(' +
    (-side * 19 + turns * 360) +
    'deg) rotateY(' +
    -y +
    'deg) rotateX(' +
    -x +
    'deg)'
  );
}
function Die({ value, side }: { value: number; side: number }) {
  return (
    <span className="die" style={{ transform: pose(value, side) }}>
      {orientations.map(([x, y], n) => (
        <span
          key={n}
          style={{
            transform:
              'rotateX(' +
              x +
              'deg) rotateY(' +
              y +
              'deg) translateZ(var(--half))',
          }}
        >
          {pips[n].map((dot) => (
            <i
              key={dot}
              style={{
                gridArea: Math.ceil(dot / 3) + ' / ' + (((dot - 1) % 3) + 1),
              }}
            />
          ))}
        </span>
      ))}
    </span>
  );
}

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
  const dice = useRef<HTMLSpanElement>(null);
  function toss() {
    const next = Math.floor(Math.random() * 36);
    setRoll(next);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const pair = dice.current!;
    const space = pair.clientWidth / 2;
    // Equal masses meet near the centre; exchange horizontal velocity on impact.
    let x = space * 0.18,
      vx = -space * 1.12;
    const frames: Keyframe[][] = [[], []];
    const dt = 1 / 60;
    const heights = [0, 0],
      speeds = [100, 116];
    for (let step = 0; step <= 54; step++) {
      const t = step / 54;
      x += vx * dt;
      if (x < 0) {
        x = 0;
        vx *= -0.76;
      }
      vx *= 0.94;
      for (let i = 0; i < 2; i++) {
        const side = i === 0 ? -1 : 1;
        const value = i === 0 ? Math.floor(next / 6) : next % 6;
        const height = heights[i];
        frames[i].push({
          offset: t,
          transform:
            'translate(' +
            side * x * Math.sin(Math.PI * t) +
            'px,' +
            -height +
            'px) ' +
            pose(value, side, (1 - t) ** 2 * 2),
        });
        heights[i] += speeds[i] * dt;
        speeds[i] -= 540 * dt;
        if (heights[i] < 0) {
          heights[i] = 0;
          speeds[i] = speeds[i] < -24 ? -speeds[i] * 0.42 : 0;
        }
      }
    }
    frames.forEach((keyframes, i) =>
      pair.children[i].animate(keyframes, { duration: 900 })
    );
  }

  return (
    <>
      <button type="button" className="dice-tile" onClick={toss}>
        <small>Roll the dice</small>
        <span ref={dice} aria-hidden="true">
          <Die value={first} side={-1} />
          <Die value={second} side={1} />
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
