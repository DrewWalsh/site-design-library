<script setup lang="ts">
import { computed, ref } from 'vue';
import { useSpecimen, useStored } from '../../shared/useSpecimen';
import './tokens.css';
const { state, go } = useSpecimen();

const colours = ['#fd7bac', '#93eea1', '#7cd9fd', '#ffb64d'];
const toy = useStored('110:toy', { name: 'Pip', fur: 0, eyes: 0, hat: 1 });
const shelf = useStored<(typeof toy.value)[]>('110:shelf', []);
const models = computed(() => (state.value === 'shelf' ? shelf.value : [toy.value]));
function save() {
  shelf.value.push({ ...toy.value, name: toy.value.name.trim() });
  go('shelf');
}
</script>
<template>
  <div class="specimen">
    <a class="skip" href="#content">Skip to content</a>

    <header>
      <button @click="go('start')">✿ odd bods</button
      ><button @click="go('shelf')">Toy shelf / {{ shelf.length }}</button>
    </header>
    <main id="content">
      <h1>
        {{ state === 'start' ? 'Make a mallow' : state === 'tag' ? 'Say hello to…' : 'Toy shelf' }}
      </h1>
      <section :class="state">
        <aside v-if="state === 'start'">
          <h2>Jelly coat</h2>
          <button
            v-for="(c, i) in colours"
            :key="c"
            :aria-pressed="toy.fur === i"
            :aria-label="['Pink', 'Mint', 'Ocean', 'Mango'][i]"
            :style="{ background: c }"
            @click="toy.fur = i"
          >
            {{ toy.fur === i ? '✓' : '' }}
          </button>
          <h2>Eyes</h2>
          <button
            v-for="(e, i) in ['Wide', 'Sleepy', 'Wink']"
            :key="e"
            :aria-pressed="toy.eyes === i"
            @click="toy.eyes = i"
          >
            {{ e }}
          </button>
        </aside>
        <figure v-for="(m, i) in models" :key="i">
          <svg viewBox="0 0 430 450" :aria-label="m.name || 'Toy'" role="img">
            <g
              stroke="var(--ink)"
              stroke-width="8"
              stroke-linejoin="round"
              stroke-linecap="round"
              :fill="colours[m.fur]"
            >
              <path
                d="M120 338Q47 390 116 406Q174 425 181 351M306 338Q379 390 310 406Q252 425 245 351M108 226C19 121 1 295 99 292M321 251C429 187 419 358 322 315"
              />
              <path
                d="M73 297Q39 256 82 207Q60 165 112 143Q124 87 173 108Q203 61 259 113Q316 95 322 159Q381 179 346 237Q399 281 347 315Q334 374 275 351Q241 405 191 361Q145 396 120 352Q60 354 73 297Z"
              />
              <g v-for="(x, j) in [160, 265]" :key="x" :transform="'translate(' + x + ' 213)'">
                <g v-if="m.eyes === 0 || (m.eyes === 2 && !j)">
                  <ellipse rx="39" ry="54" fill="white" />
                  <ellipse rx="18" ry="30" fill="var(--ink)" />
                  <circle cx="6" cy="-15" r="8" fill="white" stroke="none" />
                </g>
                <path v-else d="M-32 0q27 31 64 0" fill="none" />
              </g>
              <path d="M177 277Q221 290 251 276C240 338 187 340 177 277Z" fill="var(--ink)" />
              <path d="M194 308q21-20 42 0-21 26-42 0" stroke="none" fill="#ff887f" />
              <path d="M105 265h24m161 0h24" stroke="#ff6075" stroke-width="13" />
              <path
                v-if="m.hat === 1"
                d="M115 128L88 49L148 80L176 21L203 79L254 47L241 120Z"
                fill="#ffe14f"
              />
              <g v-if="m.hat === 2">
                <path d="M123 126Q157 3 259 81L352 135Z" fill="#75e6e4" />
                <circle cx="197" cy="58" r="12" fill="#f66" />
              </g>
            </g>
          </svg>
          <figcaption v-if="state === 'shelf'">
            <h2>{{ m.name }}</h2>
            <button
              @click="
                toy = { ...m };
                go('start');
              "
            >
              Remix</button
            ><button @click="shelf.splice(i, 1)">Remove</button>
          </figcaption>
        </figure>
        <aside v-if="state === 'start'">
          <h2>Top it off</h2>
          <button
            v-for="(h, i) in ['Bare', 'Crown', 'Cap']"
            :key="h"
            :aria-pressed="toy.hat === i"
            @click="toy.hat = i"
          >
            {{ h }}</button
          ><button class="lime" @click="go('tag')">Name it →</button>
        </aside>
        <aside v-if="state === 'tag'">
          <label>Name tag<input v-model="toy.name" maxlength="18" /></label
          ><button class="lime" :disabled="!toy.name.trim()" @click="save">Put on shelf</button>
        </aside>
        <p v-if="!models.length">Your shelf is empty. Make a mallow to get started.</p>
      </section>
      <footer>
        <button v-if="state !== 'start'" @click="go('start')">← Workshop</button
        ><span v-else
          >Choose a jelly coat, a face and a hat. Then give your new friend a name.</span
        >
      </footer>
    </main>
  </div>
</template>
<style scoped>
@import '/fonts/archivo-black.css';
@import '/fonts/space-grotesk.css';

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
  background:
    radial-gradient(#8a69bc69 2px, transparent 2px) 0 0/24px 24px,
    var(--page);
  padding: 2rem 5%;
  text-align: center;
}
header,
section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  max-width: 1250px;
  margin: auto;
}
header button:first-child {
  background: transparent;
  border: 0;
  box-shadow: none;
  padding: 0;
  font: clamp(20px, 3vw, 45px) var(--display);
  letter-spacing: -0.07em;
}
button,
input {
  background: var(--surface);
  border: 3px solid;
  border-radius: 16px;
  box-shadow: 3px 4px var(--ink);
}
h1 {
  font-size: clamp(40px, 7vw, 100px);
  letter-spacing: -0.075em;
  rotate: -3deg;
  margin: 0.45em auto;
  text-shadow: 3px 5px white;
}
figure {
  margin: 0;
  flex: 1;
  min-width: 0;
}
svg {
  max-height: 550px;
  margin: auto;
  filter: drop-shadow(7px 7px 0 white) drop-shadow(-7px -7px 0 white)
    drop-shadow(7px 10px 0 var(--ink));
}
aside {
  width: 24%;
  background: #ffffff59;
  border: 3px solid;
  border-radius: 36px;
  padding: 2%;
}
h2 {
  margin: 1rem auto;
}
aside button,
figcaption button {
  margin: 6px;
}
button[aria-pressed='true'] {
  outline: 2px dashed;
  outline-offset: 3px;
}
.lime {
  background: var(--accent);
  display: block;
  margin: 1.6rem auto;
}
.tag {
  justify-content: center;
}
.tag aside {
  width: 38%;
}
input {
  width: 94%;
  padding: 0.6em;
}
.shelf {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
}
.shelf svg {
  height: 260px;
}
footer {
  margin: 2rem auto;
  font-weight: bold;
}
@media (max-width: 800px) {
  section {
    flex-direction: column;
  }
  section figure {
    order: -1;
  }
  svg {
    max-height: 330px;
  }
  aside,
  .tag aside {
    width: 100%;
  }
  aside h2 {
    font-size: 1.15rem;
  }
  header button {
    font-size: 0.9rem;
  }
}
</style>
