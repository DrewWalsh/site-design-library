<script setup lang="ts">
import { computed, ref } from 'vue';
import { useSpecimen, useStored } from '../../shared/useSpecimen';
import './tokens.css';
const { state, go } = useSpecimen();

const shows = [
  ['Ring riders', '11:00', 'Skate along the bright rim of a frozen planet.', 23, 25, '#ff9874'],
  ['Pink moon', '14:30', 'Follow a moon that disappears every afternoon.', 82, 44, '#ff9be4'],
  [
    'Ice giants',
    '18:00',
    'Dive through clouds of neon snow on the far side of the sun.',
    40,
    84,
    '#74f7fa',
  ],
] as const;
const idx = useStored('107:world', 0),
  seats = useStored<string[]>('107:seats', []);
const show = computed(() => shows[idx.value]);
function choose(i: number) {
  if (i !== idx.value) seats.value = [];
  idx.value = i;
  go('start');
}
function toggle(s: string) {
  seats.value = seats.value.includes(s) ? seats.value.filter((x) => x !== s) : [...seats.value, s];
}
</script>
<template>
  <div class="specimen">
    <a class="skip" href="#content">Skip to content</a>

    <header>
      <button @click="go('start')">✳ orbit club</button><span>LUNAR DOME　/　SATURDAY</span
      ><button @click="go('ticket')">My pass ↗</button>
    </header>
    <main id="content">
      <section>
        <figure v-if="state === 'start'">
          <svg viewBox="0 0 560 560" aria-hidden="true">
            <circle
              v-for="i in 80"
              :key="i"
              :cx="(i * 171) % 554"
              :cy="(i * i * 7) % 559"
              :r="(i % 3) + 0.6"
              fill="#ffeec2"
              opacity=".69"
            />
            <ellipse
              v-for="i in 3"
              :key="i"
              cx="280"
              cy="280"
              :rx="145 + i * 39"
              :ry="58 + i * 43"
              :transform="'rotate(' + (i * 53 - 111) + ' 280 280)'"
              fill="none"
              stroke="#c9acf9"
              stroke-dasharray="5 5"
              stroke-width="1.6"
            />
            <path
              v-for="i in 18"
              :key="i"
              :transform="'rotate(' + 20 * i + ' 280 280)'"
              d="M259 182L280 129L302 182Z"
              fill="#ff904a"
            />
            <circle cx="280" cy="280" r="105" fill="#ffcc4d" />
            <path
              d="M222 266q14-30 32 0M301 266q14-30 32 0M256 298q24 30 48 0"
              fill="none"
              stroke="#441664"
              stroke-width="9"
              stroke-linecap="round"
            />
            <path
              d="M202 288h26m100 0h26"
              stroke="#ff8952"
              stroke-width="15"
              stroke-linecap="round"
            /></svg
          ><button
            v-for="(s, i) in shows"
            :key="i"
            :aria-label="s[0]"
            :aria-pressed="idx === i"
            :style="{ left: s[3] + '%', top: s[4] + '%', backgroundColor: s[5] }"
            @click="idx = i"
          >
            0{{ i + 1 }}
          </button>
        </figure>
        <div v-else class="dome">
          <b>◠　DOME SCREEN　◠</b>
          <div v-for="row in ['A', 'B', 'C']" :key="row">
            <button
              v-for="n in 5"
              :key="n"
              :class="{ taken: ['A3', 'B2'].includes(row + n) }"
              :disabled="['A3', 'B2'].includes(row + n) || state === 'ticket'"
              :aria-pressed="seats.includes(row + n)"
              @click="toggle(row + n)"
            >
              {{ row }}{{ n }}
            </button>
          </div>
          <p>Striped seats are taken</p>
        </div>
        <article>
          <small>SHOW 0{{ idx + 1 }}　·　{{ show[1] }}　 /　 40 MIN</small>
          <h1>
            {{ state === 'start' ? show[0] : state === 'seats' ? 'Pick seats' : 'Dome pass' }}
          </h1>
          <p v-if="state === 'start'">{{ show[2] }}</p>
          <p v-else>{{ show[0] }}　/　{{ seats.join(' · ') || 'No seats selected' }}</p>
          <button
            v-if="state === 'seats'"
            class="book"
            :disabled="!seats.length"
            @click="go('ticket')"
          >
            View pass →
          </button>
          <button v-else class="book" @click="go('seats')">
            {{ seats.length ? 'Edit seats' : 'Choose seats' }} →
          </button>
        </article>
      </section>
      <footer>
        <button v-for="(s, i) in shows" :key="i" @click="choose(i)">
          <span :style="{ color: s[5] }">0{{ i + 1 }}　/　{{ s[1] }}</span
          ><br />{{ s[0] }} ↗
        </button>
      </footer>
    </main>
  </div>
</template>
<style scoped>
@import '/fonts/space-grotesk.css';
@import '/fonts/ibm-plex-mono.css';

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

.specimen {
  background: radial-gradient(circle at 28% 39%, #54348a, transparent 48%), var(--page);
  padding: 0 5% 4rem;
}
header,
section,
footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  max-width: 1300px;
  margin: auto;
}
header {
  padding: 1.5rem 0;
  border-bottom: 1px solid #ad96d4;
}
header button:first-child {
  font: bold 2rem var(--display);
  padding: 0;
  letter-spacing: -0.06em;
}
section {
  padding: 2rem 0;
}
figure,
.dome {
  position: relative;
  width: 54%;
  margin: 0;
}
figure button {
  position: absolute;
  translate: -50% -50%;
  border-radius: 50%;
  width: 17%;
  aspect-ratio: 1;
  color: var(--page);
  box-shadow: inset -9px -10px #34145533;
  background-image: linear-gradient(
    -22deg,
    transparent 23%,
    #ffffff4f 24% 30%,
    transparent 31% 65%,
    #fff6 66% 83%,
    transparent 84%
  );
  padding: 0;
}
figure button:first-of-type:after {
  content: '';
  position: absolute;
  inset: 34% -25%;
  border: 6px solid #ffe194;
  border-top-color: transparent;
  border-radius: 100%;
  rotate: -21deg;
}
figure button[aria-pressed='true'] {
  outline: 2px dashed var(--accent);
  outline-offset: 9px;
}
article {
  width: 42%;
  border-left: 2px dashed #ad96d4;
  padding: 2rem 0 2rem 4%;
}
h1 {
  font-size: clamp(52px, 7.6vw, 118px);
  letter-spacing: -0.08em;
  margin: 0.24em 0;
  line-height: 0.9;
}
small {
  color: var(--accent);
}
p {
  max-width: 34ch;
  margin: 1rem 0 2rem;
}
.book,
.dome button[aria-pressed='true'] {
  background: var(--accent);
  color: var(--page);
  border-radius: 10px;
  padding: 1rem;
}
.book:disabled {
  opacity: 0.6;
}
footer {
  border-top: 1px solid #ad96d4;
  padding-top: 1rem;
}
footer button {
  text-align: left;
  font-size: 1.2rem;
}
footer span {
  font-size: 0.85rem;
}
.dome {
  text-align: center;
  padding: 4rem 0;
  border-radius: 50% 50% 0 0;
  background: var(--surface);
}
.dome button,
.dome button[aria-pressed='true'] {
  padding: 0;
  width: 15%;
  margin: 1%;
  border: 1px solid;
  border-radius: 12px 12px 2px 2px;
}
.dome button.taken {
  background: repeating-linear-gradient(45deg, #685591 0 4px, transparent 4px 8px);
}
.dome p {
  margin: 1rem auto;
}
@media (max-width: 760px) {
  header span {
    display: none;
  }
  header button:first-child {
    font-size: 1.6rem;
  }
  section,
  footer {
    display: block;
  }
  figure,
  .dome,
  article {
    width: 100%;
  }
  article {
    border: 0;
    padding: 1.5rem 0 0;
  }
  figure {
    max-width: 420px;
    margin: auto;
  }
}
</style>
