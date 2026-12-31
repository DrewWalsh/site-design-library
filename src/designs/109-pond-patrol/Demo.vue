<script setup lang="ts">
import { computed, ref } from 'vue';
import { useSpecimen, useStored } from '../../shared/useSpecimen';
import './tokens.css';
const { state, go } = useSpecimen();

const species = [
  ['Tree frog', 'Look for sticky toes clinging to a reed.', '#b4eb93'],
  ['Pond snail', 'A spiral shell sometimes peeks out under a lily pad.', '#ffd193'],
  ['Minnow', 'Watch for a flash of silver in a group near the edge.', '#95d6f3'],
  ['Dragonfly', 'Look for four clear wings held out like a tiny aeroplane.', '#f8b8ca'],
  ['Duckling', 'Follow the little V-shaped ripples behind the flock.', '#fbe589'],
  ['Tadpole', 'A round head with a wiggling tail hides in the shallows.', '#bdb5f8'],
];
const seen = useStored<number[]>('109:seen', []),
  chosen = useStored('109:animal', 0);
const animal = computed(() => species[chosen.value]);
function mark() {
  seen.value = seen.value.includes(chosen.value)
    ? seen.value.filter((x) => x !== chosen.value)
    : [...seen.value, chosen.value];
}
</script>
<template>
  <div class="specimen">
    <a class="skip" href="#content">Skip to content</a>

    <main id="content">
      <aside>
        <button @click="go('start')">↖ All creatures</button><small>FIELD KIT　/　№ 04</small>
        <h1>
          {{ state === 'start' ? 'Pond patrol' : state === 'book' ? 'My sightings' : animal[0] }}
        </h1>
        <p>
          {{
            state === 'start'
              ? 'Six little neighbours to find on your next pond walk. Tap a stamp for a clue.'
              : state === 'book'
                ? seen.length
                  ? 'Tap a friend to read its notes again.'
                  : 'Mark a creature in the guide to start your collection.'
                : animal[1]
          }}
        </p>
        <button v-if="state === 'guide'" class="action" @click="mark">
          {{ seen.includes(chosen) ? 'Undo sighting' : 'I spotted it!' }}
        </button>
        <div class="progress">
          <i v-for="n in 6" :key="n" :class="{ done: n <= seen.length }"></i>
        </div>
        <button class="action" @click="go('book')">Sighting book · {{ seen.length }} / 6</button>
      </aside>
      <section>
        <template v-for="(s, i) in species" :key="i"
          ><button
            v-if="state !== 'guide' || chosen === i"
            :style="{ background: s[2] }"
            :class="{ muted: state === 'book' && !seen.includes(i) }"
            @click="
              chosen = state === 'guide' ? (i + 1) % 6 : i;
              go('guide');
            "
          >
            <svg viewBox="0 0 200 174" aria-hidden="true">
              <ellipse cx="100" cy="147" rx="73" ry="10" fill="#143b3422" />
              <g
                stroke="var(--ink)"
                stroke-width="4"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <g v-if="i === 0" fill="#66c954">
                  <ellipse cx="100" cy="104" rx="74" ry="42" />
                  <ellipse cx="100" cy="85" rx="63" ry="60" />
                  <circle v-for="x in [62, 138]" :key="x" :cx="x" cy="47" r="28" fill="#fffce1" />
                  <path
                    d="M60 107l13 39 10-10 9 10 4-28m44-11-13 39-10-10-9 10-4-28"
                    fill="#c7ec89"
                  />
                </g>
                <g v-if="i === 1">
                  <path
                    d="M18 140Q35 122 103 118L118 68Q166 39 177 84Q180 118 155 141Z"
                    fill="#fff6ba"
                  />
                  <circle cx="64" cy="85" r="48" fill="#ea7958" />
                  <path
                    d="M62 131Q10 88 59 62T71 102Q52 103 62 83M135 60L124 30M159 57L171 27"
                    fill="none"
                  />
                </g>
                <path
                  v-if="i === 2"
                  d="M65 63Q153 1 177 92Q153 165 65 113L16 138V36Z"
                  fill="#ff8055"
                />
                <g v-if="i === 3" fill="#fcf6ff">
                  <path
                    d="M100 81C-6-83-17 120 100 81C16 57 1 191 100 81C188 195 185 53 100 81C210 113 203-81 100 81Z"
                  />
                  <rect x="90" y="54" width="20" height="100" rx="10" fill="#397264" />
                  <circle cx="100" cy="52" r="32" fill="#75dada" />
                </g>
                <g v-if="i === 4">
                  <path
                    d="M24 74Q52 86 93 76C47 12 170-3 157 81Q194 151 94 148Q25 148 24 74Z"
                    fill="#ffed58"
                  />
                  <path d="M141 64l43 9-37 15M52 98q43 0 62 16-31 31-62-16" fill="#ffac38" />
                </g>
                <path
                  v-if="i === 5"
                  d="M78 117Q26 146 16 62Q56 90 81 61C168-50 230 169 106 132Z"
                  fill="#7e96ed"
                />
                <g
                  :transform="
                    [
                      'translate(100 48)',
                      'translate(148 83) scale(.46)',
                      'translate(131 87) scale(.66)',
                      'translate(100 49) scale(.45)',
                      'translate(122 54) scale(.54)',
                      'translate(131 83) scale(.77)',
                    ][i]
                  "
                  fill="var(--ink)"
                >
                  <circle v-for="x in [-38, 38]" :key="x" :cx="x" r="7" />
                  <path d="M-13 19q13 17 26 0" fill="none" />
                </g>
              </g></svg
            >{{ seen.includes(i) ? '✓ ' : '' }}{{ state === 'guide' ? 'Next creature →' : s[0] }}
          </button></template
        >
      </section>
      <footer>
        <b>Walk gently.</b> Sit still for a minute before you start. Draw what you saw when you get
        home.
      </footer>
    </main>
  </div>
</template>
<style scoped>
@import '/fonts/caveat.css';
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

.specimen {
  padding: 5vw 4%;
  background:
    radial-gradient(#296c5122 1px, transparent 2px) 0 0/18px 18px,
    var(--page);
}
main {
  margin: auto;
  max-width: 1280px;
  border: 3px solid;
  border-radius: 18px;
  display: grid;
  grid-template-columns: 30% 70%;
  background: var(--surface);
  box-shadow: 5px 8px var(--ink);
}
aside {
  padding: 12% 10%;
  background: repeating-linear-gradient(transparent 0 31px, #27837622 31px 32px);
  border-right: 4px dashed;
}
aside > button:first-child {
  padding: 0;
}
small {
  display: block;
  margin: 3rem 0 1rem;
  font-weight: 700;
}
h1 {
  font-size: clamp(46px, 6.5vw, 97px);
  rotate: -5deg;
  line-height: 0.85;
}
p {
  margin: 2rem 0;
  line-height: 2rem;
  font-size: 1.14rem;
}
.progress,
section {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(3, 1fr);
}
.progress {
  grid-template-columns: repeat(6, 1fr);
  gap: 5px;
  margin: 1rem 0;
}
i {
  height: 12px;
  border: 2px solid;
  border-radius: 10px;
}
.done {
  background: var(--ink);
}
.action {
  background: var(--pop);
  border-radius: 9px;
  border: 2px solid;
}
section {
  padding: 5%;
  align-content: center;
}
section button {
  border: 3px dashed;
  border-radius: 10%;
  font: 700 clamp(22px, 2.2vw, 38px) var(--display);
  padding: 5%;
}
section button:nth-child(even) {
  rotate: 2deg;
}
section button:only-child {
  grid-column: 1/-1;
  max-width: 480px;
  justify-self: center;
  width: 100%;
}
.muted {
  filter: grayscale(1);
}
footer {
  grid-column: 1/-1;
  border-top: 3px solid;
  padding: 2rem 4%;
  background: var(--accent);
  border-radius: 0 0 14px 14px;
}
footer b {
  font: 700 2rem var(--display);
}
@media (max-width: 830px) {
  main {
    display: block;
  }
  aside {
    border: 0;
    border-bottom: 4px dashed;
    padding: 5%;
  }
  small {
    margin: 0.5rem 0;
  }
  p {
    margin: 1rem 0;
    line-height: 1.4;
  }
  section {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.65rem;
  }
}
</style>
