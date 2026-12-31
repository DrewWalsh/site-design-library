<script setup lang="ts">
import { computed, ref } from 'vue';
import { useSpecimen, useStored } from '../../shared/useSpecimen';
import './tokens.css';
const { state, go } = useSpecimen();

const creatures = [
  {
    name: 'Blush bell',
    zone: 'Sunlit shelf',
    depth: 15,
    color: '#ff99dc',
    note: 'Look for the peach glow where the long trailing ribbons meet.',
    food: 'Tiny drifting crustaceans',
    time: 'First light',
  },
  {
    name: 'Mint veil',
    zone: 'Kelp canyon',
    depth: 60,
    color: '#63ffe7',
    note: 'Paired green veils close like curtains when a shadow passes overhead.',
    food: 'Suspended algae',
    time: 'High tide',
  },
  {
    name: 'Ghost crown',
    zone: 'Twilight trench',
    depth: 220,
    color: '#ac9aff',
    note: 'A lilac crown makes slow circles in the dark, just above the sand.',
    food: 'Lantern shrimp',
    time: 'After dusk',
  },
];
const level = useStored('102:depth', 0),
  fish = computed(() => creatures[level.value]),
  log = useStored<number[]>('102:log', []);
function pin() {
  log.value = log.value.includes(level.value)
    ? log.value.filter((i) => i !== level.value)
    : [...log.value, level.value];
}
</script>
<template>
  <div class="specimen">
    <a class="skip" href="#content">Skip to content</a>

    <header>
      <button @click="go('start')">≋ drift</button><span>AQUARIUM / 04</span
      ><button @click="go('log')">Dive log · {{ log.length }}</button>
    </header>
    <main id="content">
      <section :style="{ '--glow': fish.color }">
        <nav aria-label="Depth">
          <button
            v-for="(c, i) in creatures"
            :key="i"
            :aria-pressed="i === level"
            @click="
              level = i;
              if (state === 'log') go('start');
            "
          >
            {{ c.depth }} m
          </button>
        </nav>
        <svg viewBox="0 0 680 600" aria-hidden="true">
          <defs>
            <radialGradient id="dome" cx=".35" cy=".2" r=".9">
              <stop stop-color="white" />
              <stop offset=".34" stop-color="var(--glow)" />
              <stop offset="1" stop-color="var(--glow)" stop-opacity=".19" />
            </radialGradient>
          </defs>
          <circle
            v-for="n in 55"
            :key="n"
            :cx="(n * 173) % 677"
            :cy="(n * n * 11) % 598"
            :r="(n % 4) + 1"
            fill="#bdf9ff"
            :opacity="((n % 7) + 1) / 10"
          />
          <g
            v-for="pos in [
              'translate(505 48) scale(.4) rotate(21)',
              'translate(20 340) scale(.39) rotate(-17)',
              'translate(134 54) rotate(-9 200 200)',
            ]"
            :key="pos"
            :transform="pos"
            stroke="var(--glow)"
            fill="none"
          >
            <path
              v-for="i in 9"
              :key="i"
              :d="
                'M' +
                (i * 32 + 38) +
                ' 170 q-66 65 1 123t-6 ' +
                (105 + i * 3) +
                'q-58 67 -8 ' +
                (66 - i * 5)
              "
              :stroke-width="i % 2 ? 3 : 14"
              :opacity="i % 2 ? 0.95 : 0.54"
            />
            <path
              d="M24 189C2 -63 388 -63 376 189Q350 223 311 186Q278 230 240 190Q200 235 165 190Q130 228 96 187Q54 224 24 189Z"
              fill="url(#dome)"
              stroke-width="6"
            />
            <path
              d="M63 104Q94 30 189 32"
              stroke="white"
              stroke-linecap="round"
              stroke-width="12"
            />
            <g fill="#172455" stroke="none">
              <ellipse v-for="x in [153, 245]" :key="x" :cx="x" cy="124" rx="10" ry="17" />
              <path
                d="M185 139q14 19 27 0"
                fill="none"
                stroke="#172455"
                stroke-width="6"
                stroke-linecap="round"
              />
            </g>
          </g>
        </svg>
        <article v-if="state !== 'log'">
          <small>0{{ level + 1 }} / {{ fish.zone }} · {{ fish.depth }} m</small>
          <h1>{{ fish.name }}</h1>
          <p>{{ fish.note }}</p>
          <dl v-if="state === 'species'">
            <dt>Diet</dt>
            <dd>{{ fish.food }}</dd>
            <dt>Best viewing</dt>
            <dd>{{ fish.time }}</dd>
          </dl>
          <button v-if="state === 'start'" class="light" @click="go('species')">
            Meet this jelly →</button
          ><button @click="pin">
            {{ log.includes(level) ? '− Remove sighting' : '+ Log sighting' }}
          </button>
        </article>
        <article v-else>
          <h1>Dive log</h1>
          <p v-if="!log.length">No sightings yet. Pick a depth to find your first jelly.</p>
          <button
            v-for="i in log"
            :key="i"
            class="light"
            @click="
              level = i;
              go('species');
            "
          >
            {{ creatures[i].name }} ↗
          </button>
        </article>
      </section>
      <footer>
        <h2>Inside the jelly gallery</h2>
        <button
          v-for="(c, i) in creatures"
          :key="i"
          @click="
            level = i;
            go('species');
          "
        >
          <b :style="{ color: c.color }">◉　{{ c.name }}</b
          >{{ c.time }} ↗
        </button>
      </footer>
    </main>
  </div>
</template>
<style scoped>
@import '/fonts/space-grotesk.css';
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

header,
footer {
  padding: 1rem 5%;
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}
header button:first-child {
  font: bold 2.1rem var(--display);
  letter-spacing: -0.08em;
  padding: 0;
}
header button:last-child {
  margin-left: auto;
  border: 1px solid;
  border-radius: 60px;
}
small,
header span {
  letter-spacing: 0.16em;
  text-transform: uppercase;
  font-size: 0.8rem;
  font-weight: bold;
}
section {
  position: relative;
  display: grid;
  align-items: center;
  grid-template-columns: 10% 36% 54%;
  padding: 2rem 4%;
  min-height: 680px;
  background:
    linear-gradient(115deg, #11efee20, transparent 26%, #30ffff0d 29%, transparent 36%),
    radial-gradient(ellipse at 70% 0%, #107599, transparent 68%), linear-gradient(#064369, #040e32);
}
nav {
  display: grid;
  gap: 6rem;
  border-left: 1px solid #aafaff99;
}
nav button {
  text-align: left;
  padding: 0;
}
nav button:before {
  content: '— ';
  color: var(--accent);
}
nav button[aria-pressed='true'] {
  color: var(--accent);
  font-size: 1.25rem;
}
svg {
  grid-area: 1/3;
  filter: drop-shadow(0 0 19px color-mix(in srgb, var(--glow) 42%, transparent));
}
article {
  padding: 0 1vw;
}
h1 {
  font-size: clamp(55px, 7.9vw, 120px);
  letter-spacing: -0.075em;
  line-height: 0.93;
  margin: 0.26em 0;
  color: var(--glow);
}
p {
  font-size: 1.18rem;
  max-width: 32ch;
  margin-bottom: 2rem;
}
.light {
  background: var(--accent);
  color: var(--page);
  border-radius: 30px;
  padding: 0.9em 1.4em;
  margin: 5px;
}
dt {
  color: var(--accent);
}
dd {
  margin: 0 0 1rem;
}
footer {
  padding-block: 3rem;
  justify-content: space-between;
}
footer button {
  text-align: left;
  border-left: 1px solid #567;
}
b {
  display: block;
  font-size: 1.2rem;
}
@media (max-width: 780px) {
  header span {
    display: none;
  }
  section {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    padding: 1.5rem;
    min-height: 0;
  }
  nav {
    display: flex;
    gap: 1rem;
    justify-content: space-around;
    border: 0;
  }
  svg {
    max-height: 340px;
  }
  nav button:before {
    content: '';
  }
  article {
    padding: 0;
  }
  footer {
    display: grid;
  }
}
</style>
