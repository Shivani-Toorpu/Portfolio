import Image from 'next/image';
import { ArrowUpRight, CodeXml, RefreshCw } from 'lucide-react';
import './DeskTiles.css';

function PlaceSetting() {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor">
      <circle cx="24" cy="25" r="14" />
      <circle cx="24" cy="25" r="10.5" fill="none" stroke="#393451" />
      <path d="M2 11h1v9h1.5v-9H6v9h1.5v-9H9v10q0 3-2 3v15H4V24q-2 0-2-3zm44 0v28h-3V26h-3q0-12 6-15" />
    </svg>
  );
}

function SleepingPanda() {
  return (
    <svg className="desk-panda" viewBox="0 0 72 54" fill="#10111c">
      <path
        d="M21 13h5l-5 5h5m3-14h7l-7 7h7"
        stroke="#fff6df"
        fill="none"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="61" cy="27" r="5" />
      <path d="M19 44Q21 19 43 16Q66 13 68 39Q69 47 61 47H23Z" fill="#fffaf3" />
      <path d="M25 24Q29 19 36 18Q44 29 41 43Q49 42 49 48H25ZM53 47Q50 30 64 33Q71 34 68 46Z" />
      <circle cx="11" cy="29" r="5" />
      <path
        d="M5 40Q6 25 22 25Q36 25 34 42Q34 48 25 48H13Q4 48 5 40"
        fill="#fffaf3"
      />
      <circle cx="29" cy="27" r="6" />
      <ellipse cx="16" cy="38" rx="6" ry="5" transform="rotate(32 16 38)" />
      <path
        d="M13 37q2 3 5 1"
        fill="none"
        stroke="white"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <ellipse cx="6" cy="41" rx="3" ry="2.4" />
      <ellipse cx="23" cy="43" rx="3" ry="1.7" fill="#ffb9ae" />
    </svg>
  );
}

const routine = [
  ['eat', PlaceSetting],
  ['sleep', SleepingPanda],
  ['code', CodeXml],
  ['repeat', RefreshCw],
] as const;

export default function DeskTiles() {
  return (
    <>
      <a
        className="desk-record"
        href="https://open.spotify.com/track/02BcXEH1zJYbXSabPtNlKf"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open Lose My Mind by Don Toliver featuring Doja Cat on Spotify"
      >
        <span className="desk-album" aria-hidden="true">
          <span className="desk-vinyl">
            <span className="desk-label">
              <b>F1</b>
              <small>LOSE MY MIND</small>
            </span>
          </span>
          <Image
            src="/images/f1-poster.webp"
            width={480}
            height={720}
            sizes="(max-width:760px) 64px, 120px"
            alt=""
          />
        </span>
        <span className="desk-track">
          Lose My Mind <ArrowUpRight size={14} aria-hidden="true" />
        </span>
        <span className="desk-artist">Don Toliver ft. Doja Cat</span>
      </a>

      <div className="desk-drinks">
        <p>
          Chai or coffee?
          <em>Yes.</em>
        </p>
        <svg viewBox="0 0 176 124" aria-hidden="true" className="desk-toast">
          <defs>
            <g id="desk-smile">
              <path
                d="M-15 0q3-6 6 0M9 0q3-6 6 0M-4 3q4 6 8 0"
                fill="none"
                stroke="#391e23"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M-19 5h4m30 0h4"
                stroke="#f88170"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </g>
          </defs>
          <ellipse
            cx="88"
            cy="108"
            rx="71"
            ry="7"
            fill="#240f23"
            opacity=".42"
          />
          <g
            fill="none"
            stroke="#ffebcf"
            strokeWidth="3"
            strokeLinecap="round"
            opacity=".75"
          >
            <path d="M43 32q-8-6-1-13t0-12M56 31q-5-4 0-10M120 40q-9-6-2-13t1-12M132 39q-6-5 0-11" />
          </g>
          <path
            fill="#ffd17d"
            d="m12 40 2 7 6 2-6 2-2 7-2-7-6-2 6-2zm144-20 2 6 5 2-5 2-2 6-2-6-5-2 5-2z"
          />
          <path
            className="desk-heart"
            fill="#ff8c86"
            d="M85 20C75 6 60 24 85 37C109 23 95 7 85 20"
          />
          <g className="desk-chai">
            <path
              fill="#ffd098"
              stroke="#391e23"
              strokeWidth="3"
              d="M18 44h60l-7 57q-22 10-46 0Z"
            />
            <path fill="#da7736" d="M22 48h52l-7 47q-19 6-38 0Z" />
            <path
              fill="none"
              stroke="#ffa75a"
              strokeWidth="4"
              strokeLinecap="round"
              d="m27 56 4 34m38-34-4 34M41 82v10m13-10v10"
            />
            <ellipse
              cx="48"
              cy="44"
              rx="30"
              ry="8"
              fill="#ffdfaa"
              stroke="#391e23"
              strokeWidth="3"
            />
            <ellipse cx="48" cy="45" rx="24" ry="4.5" fill="#9e421d" />
            <path
              d="M32 45q5-3 13-2"
              fill="none"
              stroke="#ffc684"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <use href="#desk-smile" x="48" y="68" />
          </g>
          <g className="desk-coffee">
            <path
              fill="none"
              stroke="#391e23"
              strokeWidth="13"
              d="M142 60c32-8 27 26-6 26"
            />
            <path
              fill="none"
              stroke="#85cbbb"
              strokeWidth="7"
              d="M142 60c32-8 27 26-6 26"
            />
            <path
              fill="#86c9b8"
              stroke="#391e23"
              strokeWidth="3"
              d="M83 54h64q1 48-24 48h-16Q83 102 83 54Z"
            />
            <path fill="#509889" d="M139 66q-2 28-32 34h15q18 0 23-37Z" />
            <ellipse
              cx="115"
              cy="54"
              rx="32"
              ry="10"
              fill="#ccf2df"
              stroke="#391e23"
              strokeWidth="3"
            />
            <ellipse cx="115" cy="55" rx="26" ry="6" fill="#70361f" />
            <path
              fill="#ffe0ac"
              d="M114 60q-22-8-10-8 6-1 11 2 6-3 11-2 10 1-12 8"
            />
            <use href="#desk-smile" x="115" y="78" />
          </g>
        </svg>
      </div>
      <div className="desk-motto">
        {routine.map(([label, Icon]) => (
          <span key={label}>
            <span aria-hidden="true">
              <Icon />
            </span>
            <code>
              {label}
              <b>()</b>;
            </code>
          </span>
        ))}
      </div>
    </>
  );
}
