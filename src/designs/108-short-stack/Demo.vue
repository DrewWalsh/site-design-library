<script setup lang="ts">
import { computed, ref } from 'vue';
import { useSpecimen, useStored } from '../../shared/useSpecimen';
import './tokens.css';
const { state, go } = useSpecimen();

const menu = [
  ['The classic', 'Salted butter & maple', 7],
  ['Bluebird', 'Wild blueberry jam', 9],
  ['Sunday best', 'Peaches & vanilla cream', 10],
  ['Nutty buddy', 'Toasted pecan crunch', 11],
] as const;
const pick = useStored('108:flavour', 0),
  height = useStored('108:height', 3),
  extra = ref(false);
const order = useStored<{ name: string; cost: number }[]>('108:check', []);
const cost = computed(() => menu[pick.value][2] + (height.value - 3) * 2 + (extra.value ? 1 : 0));
function serve() {
  order.value.push({
    name: height.value + ' × ' + menu[pick.value][0] + (extra.value ? ' + cream' : ''),
    cost: cost.value,
  });
  go('check');
}
</script>
<template>
  <div class="specimen">
    <a class="skip" href="#content">Skip to content</a>

    <main id="content">
      <nav>
        <button @click="go('start')">← Breakfast menu</button><b>OPEN DAILY　·　7 AM – 2 PM</b
        ><button @click="go('check')">Guest check ({{ order.length }})</button>
      </nav>
      <section>
        <figure>
          <h1>
            {{
              state === 'start' ? 'Dot’s Diner' : state === 'check' ? 'Guest check' : 'Your plate'
            }}
          </h1>
          <em>Hot cakes since ’58</em>
          <svg viewBox="0 0 480 380" aria-hidden="true">
            <g stroke="var(--ink)" stroke-width="5" stroke-linejoin="round">
              <ellipse cx="239" cy="294" rx="222" ry="71" fill="#7dc7c7" />
              <ellipse cx="239" cy="284" rx="222" ry="71" fill="white" />
              <ellipse cx="239" cy="284" rx="182" ry="49" fill="#d0efdf" />
              <g
                v-for="n in height"
                :key="n"
                :transform="'translate(' + (n % 2 ? 6 : -6) + ' ' + (307 - n * 39) + ')'"
              >
                <rect x="93" y="-16" width="298" height="60" rx="30" fill="#ffcf73" />
                <ellipse cx="242" cy="1" rx="149" ry="41" fill="#e98b36" />
              </g>
              <g :transform="'translate(0 ' + (307 - height * 39) + ')'">
                <path
                  d="M131 4Q157-43 248-32T352 12Q331 14 330 55Q306 78 302 34Q278 10 255 44V87Q237 120 221 86V47Q212 28 175 28Z"
                  :fill="['#b95321', '#7053bc', '#f99363', '#b3743c'][pick]"
                />
                <path d="M192-42L254-57L297-29L293-6L226 7L190-17Z" fill="#ffe443" />
                <path d="M192-42L228-17L297-29M228-17L226 7" fill="none" />
                <path
                  v-if="extra"
                  fill="white"
                  d="M195-46Q180-67 219-75Q252-77 251-95Q302-43 261-39Z"
                />
              </g>
              <path
                d="M162 265q12-29 26 0m105 0q12-29 26 0m-95 7q12 19 29 0"
                stroke-linecap="round"
                fill="none"
              />
              <path
                d="M86 42L96 78L127 88L96 99L86 135L76 97L47 87L77 79ZM378 17L385 46L416 56L385 65L378 95L368 67L346 55L371 45Z"
                fill="var(--pop)"
              />
            </g>
          </svg>
          <b>★　BOTTOMLESS FILTER COFFEE　★</b>
        </figure>
        <article v-if="state === 'start'">
          <h2>Short stacks</h2>
          <p>Three buttermilk pancakes per plate</p>
          <button
            v-for="(s, i) in menu"
            :key="i"
            class="line"
            @click="
              pick = i;
              go('plate');
            "
          >
            <span
              >{{ s[0] }}<small>{{ s[1] }}</small></span
            >${{ s[2] }}
          </button>
        </article>
        <article v-else-if="state === 'plate'">
          <h2>{{ menu[pick][0] }}</h2>
          <p>{{ menu[pick][1] }}</p>
          <label
            >Stack height · {{ height
            }}<input type="range" min="2" max="5" v-model.number="height" /></label
          ><label><input type="checkbox" v-model="extra" /> Extra cream · $1</label
          ><button class="red" @click="serve">Add plate · ${{ cost }}</button>
        </article>
        <article v-else>
          <h2>Table 04</h2>
          <p v-if="!order.length">Nothing on the ticket yet.</p>
          <div v-for="(item, i) in order" :key="i" class="line">
            {{ item.name }} · ${{ item.cost }}
            <button :aria-label="'Remove plate ' + (i + 1)" @click="order.splice(i, 1)">×</button>
          </div>
          <p>Total · ${{ order.reduce((sum, o) => sum + o.cost, 0) }}</p>
          <button class="red" @click="go('start')">Back to menu</button>
        </article>
      </section>
      <footer>
        <strong>Find the chrome trailer</strong>　42 Lake Road, opposite the ferry dock　✦　Counter
        seats only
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
  background: repeating-conic-gradient(#fff7e9 0 25%, var(--page) 0 50%) 0 0/72px 72px;
  padding: 4vw;
}
main {
  margin: auto;
  max-width: 1210px;
  background: var(--surface);
  border: 7px double var(--ink);
  box-shadow: 9px 10px 0 #62231933;
}
nav,
section,
footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  text-align: center;
}
nav {
  border-bottom: 2px solid;
  padding: 1em;
  flex-wrap: wrap;
}
section {
  align-items: stretch;
}
figure,
article {
  margin: 0;
  padding: 5% 4%;
  width: 50%;
}
figure {
  border-right: 4px double;
  background: linear-gradient(90deg, transparent 93%, #783c1914);
}
h1,
h2,
em,
.line {
  font-family: var(--display);
  font-weight: 700;
}
h1 {
  font-size: clamp(45px, 6.2vw, 96px);
  color: #ae2519;
  letter-spacing: -0.08em;
  font-style: italic;
  rotate: -6deg;
}
em {
  display: block;
  margin-top: 1.7rem;
}
svg {
  margin: 1rem auto;
}
h2 {
  font-size: clamp(32px, 3.6vw, 66px);
  letter-spacing: -0.06em;
}
.line {
  display: flex;
  justify-content: space-between;
  align-items: center;
  text-align: left;
  width: 100%;
  padding: 1.35em 0;
  border-bottom: 2px dotted;
  font-size: clamp(18px, 1.7vw, 28px);
}
small {
  display: block;
  font: 500 1rem var(--body);
  margin-top: 0.5rem;
}
p {
  margin: 1rem 0;
  font-size: 1.14rem;
}
label {
  display: block;
  margin: 2rem auto;
}
input {
  vertical-align: middle;
  accent-color: var(--ink);
}
input[type='range'] {
  display: block;
  width: 90%;
  margin: auto;
}
.red,
footer {
  background: #ac291a;
  color: white;
  padding: 1.2rem;
  justify-content: center;
  flex-wrap: wrap;
}
@media (max-width: 740px) {
  section {
    display: block;
  }
  figure,
  article {
    width: 100%;
    border: 0;
  }
  svg {
    max-height: 255px;
  }
  nav {
    padding: 0;
  }
  nav b {
    display: none;
  }
  nav button {
    font-size: 0.84rem;
    padding: 0.45rem;
  }
  article {
    border-top: 3px double;
  }
}
</style>
