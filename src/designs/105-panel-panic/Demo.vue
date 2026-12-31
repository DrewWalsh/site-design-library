<script setup lang="ts">
import { computed, ref } from 'vue';
import { useSpecimen, useStored } from '../../shared/useSpecimen';
import './tokens.css';
const { state, go } = useSpecimen();

const sessions = [
  [
    '10:00',
    'Ink attack!',
    'Mara Holt',
    'Studio A',
    'Build a villain out of five brush marks, then pass it left for an unsuspecting stranger to finish.',
  ],
  [
    '12:30',
    'Sound effects',
    'Vic Loop',
    'Main hall',
    'Letter a crash, a whisper and a sneeze with a single broad nib. Paper and pens provided.',
  ],
  [
    '14:00',
    'Robot rumble',
    'Kit Cable',
    'Main hall',
    'Two artists draw enormous machines in front of a live audience. Your prompts decide what breaks.',
  ],
  [
    '16:30',
    'Zine swap',
    'The Fold Club',
    'Print room',
    'Make an eight-page comic from one sheet. Bring six copies of your latest strip to trade.',
  ],
];
const saved = useStored<number[]>('105:stars', []),
  slot = useStored('105:event', 2);
const current = computed(() => sessions[slot.value]);
function toggle(i: number) {
  saved.value = saved.value.includes(i) ? saved.value.filter((x) => x !== i) : [...saved.value, i];
}
</script>
<template>
  <div class="specimen">
    <a class="skip" href="#content">Skip to content</a>

    <main id="content">
      <nav>
        <button @click="go('start')">◆ P/P　COMICS FEST</button><span>SAT 08 AUG　/　DOCK HALL</span
        ><button @click="go('plan')">★ MY LINE-UP ({{ saved.length }})</button>
      </nav>
      <h1>
        {{ state === 'start' ? 'Panel Panic!' : state === 'show' ? current[1] : 'My line-up' }}
      </h1>
      <section>
        <figure>
          <b>ISSUE #07</b>
          <svg viewBox="0 0 490 380" aria-hidden="true">
            <g fill="#ffe32d">
              <path
                d="M0 0L197 130L149 0L257 83L382 0L334 112L490 66L381 203L490 295L362 282L440 380H50L143 260L0 307L75 171Z"
              />
            </g>
            <g
              transform="rotate(-12 240 200)"
              stroke="#18111d"
              stroke-width="10"
              stroke-linejoin="round"
            >
              <path d="M63 405V345Q230 215 409 330L440 430" fill="#5384eb" />
              <path d="M103 132H68V240H402V133H378M243 34V91" fill="#8794c8" />
              <circle cx="243" cy="38" r="24" fill="#ff564e" />
              <rect x="101" y="83" width="270" height="213" rx="43" fill="#63ccfd" />
              <path
                d="M342 96V253H110Q110 295 149 295H327Q372 295 372 249V141Z"
                fill="#5689e0"
                stroke="none"
              />
              <rect x="128" y="123" width="219" height="88" rx="33" fill="#18111d" />
              <path
                d="M147 143L217 174Q167 225 147 143M329 143L259 174Q309 225 329 143"
                stroke="none"
                fill="#ffe32d"
              />
              <path
                d="M172 235H295V269H172ZM202 235V269M233 235V269M264 235V269"
                fill="white"
                stroke-width="7"
              />
              <path d="M218 315H283L253 348H283L206 391L230 352H191Z" fill="#ff564e" />
            </g>
          </svg>
          <button
            @click="
              slot = 2;
              go('show');
            "
          >
            Robot rumble! ↗
          </button>
        </figure>
        <article v-if="state === 'show'">
          <b>{{ current[0] }}　/　{{ current[3] }}</b>
          <h2>With {{ current[2] }}</h2>
          <p>{{ current[4] }}</p>
          <button @click="toggle(slot)">
            {{ saved.includes(slot) ? '★ Remove from line-up' : '☆ Add to line-up' }}
          </button>
        </article>
        <article v-else>
          <h2>{{ state === 'plan' ? 'Saved sessions' : 'Saturday strips' }}</h2>
          <p v-if="state === 'plan' && !saved.length">
            No stars yet. Pick a strip from the festival programme.
          </p>
          <template v-for="(s, i) in sessions" :key="i"
            ><div v-if="state === 'start' || saved.includes(i)">
              <button
                @click="
                  slot = i;
                  go('show');
                "
              >
                <small>{{ s[0] }}</small
                >{{ s[1] }}</button
              ><button
                :aria-label="'Star ' + s[1]"
                :aria-pressed="saved.includes(i)"
                @click="toggle(i)"
              >
                {{ saved.includes(i) ? '★' : '☆' }}
              </button>
            </div></template
          >
        </article>
      </section>
      <footer>FREE ENTRY　✦　ARTIST ALLEY ALL DAY　✦　LAST SWAP 17:30</footer>
    </main>
  </div>
</template>
<style scoped>
@import '/fonts/bebas-neue.css';
@import '/fonts/dm-sans.css';

.specimen {
  min-height: 100vh;
  background: var(--page);
  color: var(--ink);
  font: 500 1rem/1.5 var(--body);
  overflow-wrap: anywhere;
}
.skip {
  position: fixed;
  z-index: 50;
  top: -120px;
  left: 1rem;
  padding: 1rem;
  background: var(--surface);
  color: var(--ink);
}
.skip:focus {
  top: 12px;
}
button {
  color: inherit;
  border: 0;
  background: transparent;
  font-weight: 700;
  padding: 0.55em 0.9em;
  transition: transform 0.15s;
}
button:hover:not(:disabled) {
  transform: translateY(-2px);
  text-decoration: underline;
}
button:focus-visible,
a:focus-visible {
  outline: 3px solid currentColor;
  outline-offset: 3px;
}
h1,
h2,
h3,
p {
  margin: 0;
}
h1,
h2 {
  font-family: var(--display);
  line-height: 1.04;
}
svg {
  display: block;
}

main {
  max-width: 1340px;
  padding: 1.5rem 4%;
  margin: auto;
}
nav,
article div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
}
nav,
footer {
  border-block: 4px solid;
  font-weight: 900;
}
nav button:last-child,
article > button {
  background: var(--surface);
}
h1 {
  font-size: clamp(55px, 15vw, 217px);
  text-transform: uppercase;
  font-style: italic;
  letter-spacing: -0.02em;
  text-shadow: 5px 6px var(--accent);
  text-align: center;
  margin: 1vw 0;
}
section {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 14px;
}
figure,
article {
  border: 6px solid;
  margin: 0;
  position: relative;
}
figure {
  background:
    radial-gradient(#bd293e 1.7px, transparent 2px) 0 0/9px 9px,
    var(--accent);
  overflow: hidden;
  display: grid;
  align-items: end;
}
figure b,
figure button {
  position: absolute;
  border: 4px solid;
  background: white;
  padding: 0.5em 0.9em;
}
figure b {
  top: 0;
  left: 0;
  background: var(--surface);
}
figure button {
  bottom: 6%;
  right: 4%;
  transform: rotate(-5deg);
  font: clamp(26px, 3vw, 44px) var(--display);
  box-shadow: 5px 5px;
}
article {
  background: white;
  display: flex;
  flex-direction: column;
}
h2,
article > b {
  background: var(--pop);
  font-size: clamp(29px, 3.3vw, 55px);
  padding: 0.4em;
}
article div {
  border-top: 5px solid;
  flex: 1;
}
article div:nth-child(odd) {
  background: var(--surface);
}
article button {
  font: clamp(25px, 3vw, 46px) var(--display);
  padding: 0.42em;
}
small {
  font: bold 1rem var(--body);
  margin-right: 1em;
}
p {
  padding: 2rem;
  font-size: 1.3rem;
}
footer {
  margin-top: 1rem;
  padding: 1rem;
  text-align: center;
}
@media (max-width: 820px) {
  section {
    grid-template-columns: 1fr;
  }
  nav {
    font-size: 0.8rem;
    justify-content: center;
  }
  nav span {
    order: 3;
    width: 100%;
    text-align: center;
  }
  small {
    font-size: 0.8rem;
  }
  article button {
    padding: 0.25em;
  }
}
</style>
