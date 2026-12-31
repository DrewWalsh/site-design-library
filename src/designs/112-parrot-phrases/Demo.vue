<script setup lang="ts">
import { computed, ref } from 'vue';
import { useSpecimen, useStored } from '../../shared/useSpecimen';
import './tokens.css';
const { state, go } = useSpecimen();

const words = [
  ['¡Hola!', 'Hello!'],
  ['Gracias', 'Thank you'],
  ['Por favor', 'Please'],
  ['¿Cómo estás?', 'How are you?'],
  ['Hasta luego', 'See you later'],
  ['Buenos días', 'Good morning'],
];
const cursor = useStored('112:card', 0),
  flip = ref(false),
  step = ref(0),
  score = ref(0),
  answer = ref(-1);
const q = computed(() => [3, 0, 4, 1, 5, 2][step.value]);
function turn(i: number) {
  cursor.value = i;
  flip.value = false;
  go('start');
}
function quiz() {
  step.value = score.value = 0;
  answer.value = -1;
  go('quiz');
}
function check(i: number) {
  answer.value = i;
  if (i === q.value) score.value++;
}
</script>
<template>
  <div class="specimen">
    <a class="skip" href="#content">Skip to content</a>

    <main id="content">
      <nav>
        <strong>pico<span>.</span></strong
        ><button @click="turn(cursor)">01　Cards</button
        ><button @click="go('review')">02　Words</button><button @click="quiz">03　Quiz</button>
      </nav>
      <section>
        <header>ES　/　EN　　<span>UNIT 01　·　GREETINGS</span></header>
        <figure>
          <svg viewBox="0 0 440 530" aria-hidden="true">
            <rect width="440" height="530" fill="#ff693a" />
            <circle cx="224" cy="205" r="178" fill="#ffe443" />
            <path d="M0 530V240A150 150 0 0 1 150 90H223V530Z" fill="#151d49" />
            <path d="M220 88A220 202 0 0 1 440 290H220Z" fill="#fff9d7" />
            <path d="M220 290H409A186 123 0 0 1 220 413Z" fill="#259886" />
            <path d="M220 88A220 202 0 0 1 440 290H372Q372 153 220 88" fill="#151d49" />
            <circle cx="141" cy="207" r="63" fill="white" />
            <circle cx="163" cy="204" r="34" fill="#151d49" />
            <circle cx="175" cy="191" r="9" fill="white" />
            <path v-if="flip" d="M97 206H189" stroke="#151d49" stroke-width="98" />
            <path d="M0 341Q215 319 220 530H0Z" fill="#7365ec" />
            <path d="M0 401Q143 400 149 530H0Z" fill="#ff9bc5" />
            <path d="M0 462A77 68 0 0 1 77 530H0Z" fill="#ffe443" />
            <path d="M311 530V443H355V530M377 530V443H421V530" fill="#151d49" />
          </svg>
        </figure>
        <article v-if="state === 'start'">
          <small>0{{ cursor + 1 }} / 06　 ·　 {{ flip ? 'English' : 'Español' }}</small>
          <h1>{{ words[cursor][flip ? 1 : 0] }}</h1>
          <button class="flip" @click="flip = !flip">
            {{ flip ? 'Show Spanish' : 'Reveal English' }} ↻
          </button>
          <div class="arrows">
            <button @click="turn((cursor + 5) % 6)">← Back</button
            ><button @click="cursor === 5 ? quiz() : turn(cursor + 1)">
              {{ cursor === 5 ? 'Try quiz' : 'Next' }} →
            </button>
          </div>
        </article>
        <article v-else-if="state === 'review'">
          <h1>Word list</h1>
          <button v-for="(w, i) in words" :key="i" class="row" @click="turn(i)">
            {{ w[0] }}<span>{{ w[1] }} ↗</span>
          </button>
        </article>
        <article v-else-if="step < 6">
          <small>QUIZ · {{ step + 1 }} / 6</small>
          <h1>{{ words[q][0] }}</h1>
          <button
            class="row"
            v-for="n in [0, 1, 2]"
            :key="n"
            :disabled="answer !== -1"
            @click="check((n + q + (step % 3) + 4) % 6)"
          >
            {{ words[(n + q + (step % 3) + 4) % 6][1] }}
          </button>
          <p role="status" v-if="answer !== -1">
            {{ answer === q ? '¡Bien!' : 'Answer — ' + words[q][1] }}
            <button
              @click="
                step++;
                answer = -1;
              "
            >
              Continue →
            </button>
          </p>
        </article>
        <article v-else>
          <h1>{{ score }} / 6</h1>
          <button @click="quiz">Try again ↻</button
          ><button @click="go('review')">Study words →</button>
        </article>
        <footer>
          <button
            v-for="(w, i) in words"
            :key="i"
            :aria-pressed="state === 'start' && cursor === i"
            @click="turn(i)"
          >
            {{ w[0] }}
          </button>
        </footer>
      </section>
    </main>
  </div>
</template>
<style scoped>
@import '/fonts/archivo-black.css';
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
  padding: 4vw;
}
main {
  margin: auto;
  max-width: 1350px;
  display: grid;
  grid-template-columns: 16% 84%;
  border: 3px solid;
}
nav {
  display: flex;
  flex-direction: column;
  background: var(--ink);
  color: white;
  padding: 12% 6%;
  gap: 1rem;
}
strong {
  font: clamp(28px, 4vw, 65px) var(--display);
  letter-spacing: -0.08em;
  margin-bottom: 2rem;
}
strong span {
  color: var(--pop);
}
nav button {
  text-align: left;
  padding: 0.55em;
}
section {
  display: grid;
  grid-template-columns: 44% 56%;
  background: var(--surface);
}
header,
footer,
.arrows,
.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
}
header,
footer {
  grid-column: 1/-1;
  background: var(--pop);
  font-weight: bold;
}
header {
  letter-spacing: 0.1em;
  padding: 1.4rem 4%;
}
figure {
  margin: 0;
  display: grid;
  align-items: end;
  background: var(--accent);
}
article {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: 9%;
  min-width: 0;
}
h1 {
  font-size: clamp(36px, 5.6vw, 88px);
  letter-spacing: -0.08em;
  margin: 0.38em 0;
  line-height: 0.99;
}
.flip {
  border-bottom: 3px solid;
  padding: 0.5em 0;
}
.arrows {
  width: 100%;
  gap: 0.4rem;
  margin-top: 4rem;
}
.arrows button:last-child,
p button {
  background: var(--ink);
  color: white;
  padding: 1.1em 2em;
}
.row {
  border-bottom: 1px solid;
  width: 100%;
  padding: 1em 0;
}
p {
  margin-top: 1rem;
}
footer {
  background: #a4e4d0;
}
footer button {
  padding: 1.3rem 0.6rem;
  flex: auto;
}
footer button[aria-pressed='true'] {
  background: var(--ink);
  color: white;
}
@media (max-width: 800px) {
  main {
    display: block;
  }
  nav {
    padding: 1rem;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 0.3rem;
    align-items: center;
    justify-content: space-between;
  }
  strong {
    margin: 0;
  }
  nav button {
    padding: 0.2rem;
    font-size: 0.86rem;
  }
}
@media (max-width: 590px) {
  section {
    display: block;
  }
  svg {
    max-height: 245px;
    margin: auto;
  }
  header {
    font-size: 0.72rem;
  }
  article {
    padding: 7%;
  }
  .arrows {
    margin-top: 1.5rem;
  }
  .arrows button:last-child {
    padding: 0.75em;
  }
  footer button {
    width: 50%;
  }
}
</style>
