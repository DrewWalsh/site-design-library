<script setup lang="ts">
import { computed, ref } from 'vue';
import { useSpecimen, useStored } from '../../shared/useSpecimen';
import './tokens.css';
const { state, go } = useSpecimen();

const trails = [
  [
    'Fern Hollow',
    '30 min',
    'Follow the lower boardwalk past two red bridges. Turn back at the fern wall.',
    21,
    70,
  ],
  [
    'Bear Pass',
    '75 min',
    'Take the switchbacks behind the lookout. Follow the stone posts to the saddle.',
    52,
    37,
  ],
  [
    'Blue Falls',
    '45 min',
    'Cross the short wooden bridge. Keep the stream on your left to reach the falls.',
    80,
    59,
  ],
] as const;
const spot = useStored('104:spot', 1),
  earned = useStored<number[]>('104:badges', []);
const active = computed(() => trails[spot.value]);
</script>
<template>
  <div class="specimen">
    <a class="skip" href="#content">Skip to content</a>

    <main id="content">
      <header>
        <button @click="go('start')">▲ PEAK QUEST</button
        ><button @click="go('badges')">★ {{ earned.length }} / 3 BADGES</button>
      </header>
      <section>
        <div class="map" v-if="state === 'start'">
          <svg viewBox="0 0 240 114" shape-rendering="crispEdges" aria-hidden="true">
            <rect width="240" height="114" fill="#77d6ed" />
            <path
              fill="#fff9d0"
              d="M0 32V20H20V15H33V9H52V16H61V25H83V32ZM162 31V22H187V13H193V7H211V12H223V22H240V31Z"
            />
            <path
              v-for="x in [0, 70, 143]"
              :key="x"
              :transform="'translate(' + x + ' ' + (x === 70 ? -3 : 12) + ')'"
              d="M0 72V58H10V50H20V39H29V28H37V16H45V7H58V18H65V26H72V38H83V52H93V72Z"
              fill="#54649d"
              stroke="#253e62"
              stroke-width="2"
            />
            <path
              v-for="x in [0, 70, 143]"
              :key="x"
              :transform="'translate(' + x + ' ' + (x === 70 ? -3 : 12) + ')'"
              d="M29 30V28H37V16H45V7H58V18H65V26H72V36H63V31H53V24H48V34H39V30Z"
              fill="#fff9e4"
            />
            <path fill="#81cb53" d="M0 43H29V52H78V45H102V39H152V54H240V114H0Z" />
            <path d="M168 52v20h-13v17h23v20h30" fill="none" stroke="#3aa3da" stroke-width="14" />
            <path
              d="M12 114V94H49V81H87V64H124V47M87 81H112V92H143V78H191V63"
              stroke="#fff0a0"
              stroke-width="5"
              fill="none"
            />
            <g
              v-for="n in 45"
              :key="n"
              :transform="'translate(' + ((n * 67) % 238) + ' ' + (51 + ((n * n * 3) % 60)) + ')'"
              fill="#135444"
            >
              <path d="M-1 0v-4h-5v-3h3v-4h2v-4h3v4h2v4h2v3h-5v4Z" />
              <path fill="#29a767" d="M-5 -6h4v-7h2v4h2v3Z" />
            </g>
            <g transform="translate(93 90)">
              <path fill="#964337" d="M0 0h20v16H0z" />
              <path fill="#ff8140" d="M-4 1v-4h5v-4h5v-4h8v4h5v4h5v4Z" />
              <path fill="#ffeb78" d="M2 5h5v5H2zm10 0h5v11h-5z" />
            </g>
          </svg>
          <button
            v-for="(t, i) in trails"
            :key="i"
            :style="{ left: t[3] + '%', top: t[4] + '%' }"
            :aria-label="t[0]"
            :aria-pressed="spot === i"
            @click="spot = i"
          >
            {{ i + 1 }}
          </button>
        </div>
        <div class="readout">
          <div>
            <small>ZONE 0{{ spot + 1 }} / {{ active[1] }}</small>
            <h1>{{ state === 'badges' ? 'Badge album' : active[0] }}</h1>
            <p v-if="state === 'trail'">{{ active[2] }}</p>
            <p v-if="state === 'badges'">
              {{
                earned.length
                  ? earned.map((i) => '★ ' + trails[i][0]).join(' · ')
                  : 'Complete a walk to unlock a badge.'
              }}
            </p>
          </div>
          <button
            v-if="state === 'trail'"
            @click="
              earned = earned.includes(spot) ? earned.filter((i) => i !== spot) : [...earned, spot]
            "
          >
            {{ earned.includes(spot) ? 'Undo completion' : 'Claim badge' }}
          </button>
          <button v-else @click="go(state === 'start' ? 'trail' : 'start')">
            {{ state === 'start' ? 'Route notes ▶' : 'Back to map' }}
          </button>
        </div>
      </section>
      <footer>
        <button
          v-for="(t, i) in trails"
          :key="i"
          @click="
            spot = i;
            go('trail');
          "
        >
          {{ earned.includes(i) ? '★' : '0' + (i + 1) }}　{{ t[0] }}<br />{{ t[1] }}
        </button>
      </footer>
    </main>
  </div>
</template>
<style scoped>
@import '/fonts/press-start-2p.css';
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
  color: var(--surface);
  background: repeating-linear-gradient(90deg, #ffffff04 0 2px, transparent 2px 8px), var(--page);
}
main {
  max-width: 1230px;
  margin: auto;
  padding: 2rem 4%;
}
header,
footer,
.readout {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}
header {
  font: clamp(12px, 1.45vw, 21px) var(--display);
  color: var(--accent);
  margin-bottom: 2rem;
}
header button {
  padding: 0;
}
section {
  border: 6px solid var(--ink);
  outline: 4px solid var(--pop);
  box-shadow: 12px 12px #061e19;
}
.map {
  position: relative;
}
.map button {
  position: absolute;
  translate: -50% -85%;
  background: white;
  color: var(--ink);
  border: 3px solid;
  box-shadow: 4px 4px;
  font: bold 1.1rem var(--body);
  padding: 0;
  width: 42px;
}
.map button[aria-pressed='true'],
.readout button {
  background: var(--accent);
  outline: 3px solid;
  outline-offset: 3px;
}
.readout {
  background: var(--surface);
  color: var(--ink);
  padding: 2rem;
  border-top: 5px solid;
}
.readout div {
  max-width: 54ch;
}
h1 {
  font-size: clamp(19px, 2.8vw, 35px);
  line-height: 1.45;
  margin-top: 0.5em;
}
p {
  margin: 1rem 0;
}
footer {
  padding-top: 2rem;
}
footer button {
  border: 2px dashed var(--pop);
  flex: auto;
  text-align: left;
}
@media (max-width: 560px) {
  main {
    padding-top: 1rem;
  }
  .readout {
    padding: 1.3rem;
  }
  .map button {
    width: 34px;
    min-height: 34px;
  }
  header {
    justify-content: center;
  }
  footer button {
    width: 100%;
  }
}
</style>
