<script setup lang="ts">
import { computed, ref } from 'vue';
import { useSpecimen, useStored } from '../../shared/useSpecimen';
import './tokens.css';
const { state, go } = useSpecimen();

const pages = [
  [
    'A very small light',
    'Every night, Pip counted the lights in the valley. Seven in the village, one on the hill, and one that tickled his nose. “You’re new,” he whispered.',
  ],
  [
    'An unexpected guest',
    '“I’m a star,” said the light. “I seem to have fallen out of bed.” Pip held out his tail. “Then you can share mine.”',
  ],
  [
    'A pocket of dawn',
    'By morning the star had gone. But tucked in the tip of his tail was a tiny patch of sunshine. Pip took it everywhere, even on rainy days.',
  ],
];
const page = useStored('111:page', 0),
  mark = useStored('111:mark', -1),
  large = ref(false);
function open(i: number) {
  page.value = i;
  go('read');
}
</script>
<template>
  <div class="specimen">
    <a class="skip" href="#content">Skip to content</a>

    <header>
      <button @click="go('start')">✧　Little Lantern</button
      ><button @click="go('contents')">Chapters ☰</button>
    </header>
    <main id="content">
      <article v-if="state === 'start'">
        <small>A BEDTIME STORY　 ·　 3 CHAPTERS</small>
        <h1>The fox who<br /><em>caught a star</em></h1>
        <button class="gold" @click="open(0)">Begin the story →</button>
      </article>
      <article v-else-if="state === 'contents'">
        <h1>Chapters</h1>
        <button v-for="(p, i) in pages" :key="i" class="row" @click="open(i)">
          0{{ i + 1 }}　{{ p[0] }} {{ mark === i ? '★' : '↗' }}
        </button>
      </article>
      <article v-else>
        <small>CHAPTER {{ page + 1 }} OF 3</small>
        <h1>{{ pages[page][0] }}</h1>
        <p :class="{ large }">{{ pages[page][1] }}</p>
        <button :aria-pressed="large" @click="large = !large">
          {{ large ? 'Smaller' : 'Larger' }} type</button
        ><button @click="mark = mark === page ? -1 : page">
          {{ mark === page ? '★ Bookmarked' : '☆ Bookmark' }}</button
        ><button class="gold" @click="page === 2 ? go('contents') : open(page + 1)">
          {{ page === 2 ? 'The end' : 'Next →' }}
        </button>
      </article>
      <svg viewBox="0 0 1200 430" aria-hidden="true">
        <defs>
          <linearGradient id="dusk" x2="0" y2="1">
            <stop stop-color="#1e214c" />
            <stop
              offset="1"
              :stop-color="state === 'read' ? ['#61419e', '#cc669c', '#ffc678'][page] : '#a76ecb'"
            />
          </linearGradient>
        </defs>
        <rect width="1200" height="430" fill="url(#dusk)" />
        <g fill="#ffe390">
          <path d="M207 20a78 78 0 1 0 85 111Q169 161 207 20Z" />
          <path
            v-for="n in 45"
            :key="n"
            :transform="
              'translate(' +
              ((n * 83) % 1190) +
              ' ' +
              ((n * n * 7) % 213) +
              ') scale(' +
              ((n % 4) + 1) / 5 +
              ')'
            "
            d="M0-12L3-3L10 0L3 3L0 12L-3 3L-10 0L-3-3Z"
          />
        </g>
        <path d="M0 155Q140 54 400 236T850 197T1200 145V430H0Z" fill="#5551a2" />
        <path d="M0 261Q184 131 465 280T901 224T1200 230V430H0Z" fill="#3a317c" />
        <g
          v-for="x in [19, 82, 122, 249, 294, 362, 833, 917, 990, 1042, 1148]"
          :key="x"
          :transform="
            'translate(' + x + ' ' + (304 + (x % 69)) + ') scale(' + ((x % 3) + 2) / 3 + ')'
          "
          fill="#191e47"
        >
          <path d="M0-170L-41-91L-19-95L-57-30L-14-42V50H14V-42L57-30L19-95L41-91Z" />
        </g>
        <path d="M0 304Q200 419 450 301T869 318T1200 265V430H0Z" fill="#151838" />
        <g transform="translate(599 233)">
          <ellipse rx="135" ry="77" fill="#d6573c" />
          <path
            d="M-137-118L-74-69L-18-83L13-141L41-59Q76 53-56 57Q-151 54-137-118Z"
            fill="#ff9450"
          />
          <path d="M-136-44Q-66-49-39 7Q-24-49 41-48Q43 35-38 50Q-123 40-136-44Z" fill="#ffe9ba" />
          <path
            d="M-99-19q13 13 26-2m56-3q15 15 27-2"
            stroke="#392442"
            stroke-width="5"
            fill="none"
            stroke-linecap="round"
          />
          <path d="M-51 2L-24 0L-37 15Z" fill="#231f39" />
          <path d="M102-54C240 68 40 159-170 32Q51 70 102-54Z" fill="#fb7a3e" />
          <path d="M-170 32Q-124 43-54 32L-72 48L-36 53L-69 76Z" fill="#fff0bf" />
          <path d="M65-167L77-132L113-124L78-112L65-78L51-111L18-123L51-134Z" fill="#ffec80" />
        </g>
      </svg>
      <footer>
        <button v-if="mark >= 0" @click="open(mark)">★ Return to {{ pages[mark][0] }}</button
        ><button v-else @click="go('contents')">Browse the chapters　→</button>
        <p>Written and illustrated at Little Lantern　·　Volume 01</p>
      </footer>
    </main>
  </div>
</template>
<style scoped>
@import '/fonts/libre-baskerville.css';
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
  text-align: center;
  background:
    radial-gradient(1.5px 1.5px at 13% 120px, #ffe799 99%, transparent),
    radial-gradient(2px 2px at 85% 230px, #fff 99%, transparent), var(--page);
}
header {
  display: flex;
  justify-content: space-between;
  max-width: 1300px;
  align-items: center;
  margin: auto;
  padding: 1.6rem 5%;
}
header button:first-child {
  font: italic 700 1.25rem var(--display);
  padding: 0;
}
article {
  padding: 2rem 5% 0;
  position: relative;
  z-index: 1;
}
small {
  letter-spacing: 0.15em;
}
h1 {
  font-size: clamp(39px, 6.1vw, 93px);
  letter-spacing: -0.065em;
  line-height: 1.12;
  margin: 0.25em 0;
}
em,
button {
  color: var(--accent);
}
.gold {
  background: var(--accent);
  color: var(--page);
  border-radius: 40px;
  padding: 1em 2em;
  margin: 0.8em;
}
svg {
  width: 100%;
  margin-top: -4vw;
}
article p {
  max-width: 46ch;
  margin: 1.2rem auto;
  font: 1.28rem/1.7 var(--display);
  text-align: left;
}
article .large {
  font-size: 1.75rem;
}
.row {
  display: block;
  max-width: 450px;
  width: 100%;
  margin: auto;
  border-bottom: 1px solid #ffffff50;
  padding: 1rem;
}
footer {
  background: #151838;
  padding: 1rem 4% 4rem;
}
footer p {
  margin-top: 1rem;
}
@media (max-width: 620px) {
  header {
    padding: 1rem 3%;
  }
  header button:first-child {
    font-size: 1rem;
  }
  main {
    overflow: hidden;
  }
  svg {
    width: 165%;
    max-width: none;
    margin: 0 0 0 -32.5%;
  }
  small {
    font-size: 0.72rem;
  }
  article {
    padding: 2rem 4%;
  }
  h1 {
    margin: 0.55em 0;
  }
}
</style>
