<script setup lang="ts">
import { computed, ref } from 'vue';
import { useSpecimen, useStored } from '../../shared/useSpecimen';
import './tokens.css';
const { state, go } = useSpecimen();

const flavours = [
  {
    name: 'Sunny orange',
    color: '#ff7146',
    fruit: '#ffd534',
    note: 'Sweet orange up front, bitter peel at the finish.',
    pair: 'Salted popcorn',
  },
  {
    name: 'Lime time',
    color: '#a6ee70',
    fruit: '#deff53',
    note: 'A sharp squeeze of lime with a soft mint finish.',
    pair: 'Chilli tacos',
  },
  {
    name: 'Berry loud',
    color: '#ff91cd',
    fruit: '#ff5774',
    note: 'Tart raspberry with a splash of pink grapefruit.',
    pair: 'Lemon shortbread',
  },
];
const pick = ref(0),
  f = computed(() => flavours[pick.value]);
const counts = useStored('101:case', [0, 0, 0]);
const total = computed(() => counts.value.reduce((a, b) => a + b, 0));
</script>
<template>
  <div class="specimen">
    <a class="skip" href="#content">Skip to content</a>

    <header>
      <button class="logo" @click="go('start')">Zing!</button
      ><button @click="go('mix')">Mix a six</button
      ><button class="pill" @click="go('bag')">Bag ({{ total }})</button>
    </header>
    <main id="content">
      <section>
        <div v-if="state === 'start'">
          <b>★ REAL JUICE · BIG BUBBLES</b>
          <h1>LOUD<br />BY<br />NATURE<span>.</span></h1>
          <p>{{ f.name }} / Sparkling fruit soda</p>
          <button class="buy" @click="go('mix')">Build a six-pack ↗</button>
        </div>
        <div v-else>
          <h1 class="small">{{ state === 'mix' ? 'Mix a six' : 'Your bag' }}</h1>
          <p role="status">{{ total }} of 6 cans · ${{ total * 3 }}</p>
          <div class="slots">
            <i
              v-for="n in 6"
              :key="n"
              :style="{
                background: flavours.find(
                  (_, i) => counts.slice(0, i + 1).reduce((a, b) => a + b, 0) >= n,
                )?.color,
              }"
            ></i>
          </div>
          <div class="line" v-for="(item, i) in flavours" :key="item.name">
            {{ item.name
            }}<button
              :aria-label="'Remove ' + item.name"
              :disabled="!counts[i]"
              @click="
                counts[i]--;
                pick = i;
              "
            >
              −</button
            >{{ counts[i]
            }}<button
              :aria-label="'Add ' + item.name"
              :disabled="total === 6"
              @click="
                counts[i]++;
                pick = i;
              "
            >
              +
            </button>
          </div>
          <button v-if="state === 'mix'" class="buy" @click="go('bag')">Review bag →</button
          ><button v-else class="buy" @click="counts = [0, 0, 0]">Empty bag</button>
          <p>
            {{
              total === 6
                ? 'Packed and ready for the cooler.'
                : 'Fill all six slots for a complete case.'
            }}
          </p>
        </div>
        <svg
          viewBox="0 0 560 570"
          role="img"
          :aria-label="f.name + ' soda can with a smiling citrus wheel'"
        >
          <g stroke="var(--ink)" stroke-width="6" stroke-linejoin="round">
            <path
              fill="var(--surface)"
              d="M63 87l123 51L173 15l101 99 73-108 14 137 153-50-79 119 116 44-125 51 106 110-155-21 30 141-135-82-96 100 22-145-170 37 108-108L7 261l135-42Z"
            />
            <ellipse cx="290" cy="534" rx="166" ry="20" fill="var(--ink)" />
            <g transform="rotate(13 280 280)">
              <path d="M165 85L150 120V440L170 478H385L406 440V120L390 85Z" :fill="f.color" />
              <rect x="158" y="70" width="239" height="26" rx="13" fill="white" />
              <rect x="160" y="468" width="236" height="25" rx="12" fill="white" />
              <path
                d="M169 136V394"
                stroke="white"
                stroke-opacity=".5"
                stroke-width="10"
                stroke-linecap="round"
              />
              <text
                x="276"
                y="209"
                text-anchor="middle"
                font-size="79"
                fill="#fff9df"
                paint-order="stroke"
                stroke-width="10"
              >
                Zing!
              </text>
              <circle cx="280" cy="320" r="91" :fill="f.fruit" />
              <circle cx="280" cy="320" r="76" fill="none" stroke="#fff9df" stroke-width="10" />
              <path
                v-for="n in 8"
                :key="n"
                d="M280 320v-73"
                stroke="#fff9df"
                :transform="'rotate(' + n * 45 + ' 280 320)'"
              />
              <path d="M221 289h119v17q-25 44-60-2-34 46-59 2Z" fill="var(--ink)" />
              <path d="M240 294l-9 10m68-10-9 10" stroke="white" />
              <path d="M247 340q32 52 65-3" fill="none" stroke-linecap="round" />
              <text
                x="278"
                y="443"
                text-anchor="middle"
                font-size="18"
                fill="var(--ink)"
                stroke="none"
              >
                {{ f.name.toUpperCase() }}
              </text>
            </g>
            <g fill="white">
              <circle cx="80" cy="176" r="20" />
              <circle cx="93" cy="125" r="10" />
              <circle cx="446" cy="452" r="29" />
              <circle cx="496" cy="474" r="9" />
            </g>
            <path
              fill="var(--pop)"
              d="M380 55Q444 0 489 38Q453 97 380 55ZM89 432Q44 412 21 487Q86 490 89 432Z"
            />
          </g>
        </svg>
      </section>
      <div class="ticker" aria-hidden="true">
        <span v-for="i in 6" :key="i">330 ML ✷ FRUIT SODA ✷ ICE COLD ✷ </span>
      </div>
      <article>
        <h2>Pick your pop.</h2>
        <div>
          <button
            v-for="(item, i) in flavours"
            :key="item.name"
            :aria-pressed="pick === i"
            @click="pick = i"
            :style="{ background: item.color }"
          >
            {{ item.name }}
          </button>
        </div>
        <p aria-live="polite">{{ f.note }} Try with {{ f.pair.toLowerCase() }}.</p>
      </article>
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

header,
section {
  display: flex;
  align-items: center;
  max-width: 1340px;
  margin: auto;
  padding: 0 5%;
}
header {
  border-bottom: 3px solid;
  flex-wrap: wrap;
}
.logo,
svg,
.buy,
.ticker {
  font-family: var(--display);
}
.logo {
  margin-right: auto;
  font-size: clamp(28px, 4vw, 53px);
  padding: 0.2em 0;
  letter-spacing: -0.08em;
  font-style: italic;
}
.pill,
.buy,
article button {
  background: var(--surface);
  border: 3px solid;
  border-radius: 100px;
  box-shadow: 4px 4px var(--ink);
}
section {
  padding-block: 3vw;
  min-height: 590px;
  justify-content: space-between;
}
section > div {
  width: 51%;
}
svg {
  width: 49%;
}
h1 {
  font-size: clamp(50px, 8vw, 109px);
  line-height: 0.86;
  letter-spacing: -0.08em;
  transform: skewY(-4deg);
  margin: 0.28em 0 0.43em;
}
h1 span {
  color: #bd2915;
}
p {
  font-size: 1.2rem;
  font-weight: 700;
}
.buy {
  background: var(--ink);
  color: white;
  box-shadow: 5px 5px var(--accent);
  border-color: var(--ink);
  margin: 1.4em 0;
  font-size: 1.22rem;
}
.ticker {
  overflow: hidden;
  white-space: nowrap;
  background: var(--ink);
  color: var(--page);
  padding: 0.6em 0;
  font-size: 1.6rem;
}
article {
  text-align: center;
  background: var(--surface);
  padding: 4rem 6%;
}
h2,
.small {
  font-size: clamp(39px, 5vw, 76px);
  letter-spacing: -0.06em;
}
article button {
  margin: 1.6em 0.5em;
}
article button[aria-pressed='true'] {
  outline: 3px dashed;
  outline-offset: 5px;
}
.line,
.slots {
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 2px solid;
  font-weight: bold;
  padding: 0.55em 0;
}
.line button:first-child {
  margin-left: auto;
}
.line button {
  background: white;
  border-radius: 50%;
}
button:disabled {
  opacity: 0.5;
}
i {
  width: 13%;
  height: 60px;
  border: 3px solid;
  border-radius: 10px;
}
@media (max-width: 730px) {
  section {
    display: block;
    padding-top: 2rem;
  }
  section > div,
  svg {
    width: 100%;
  }
  svg {
    max-height: 380px;
  }
  h1 {
    font-size: 14vw;
  }
  header button {
    padding: 0.4em;
  }
  article button {
    margin: 0.7em;
  }
}
</style>
