<script setup lang="ts">
import { computed, ref } from 'vue';
import { useSpecimen, useStored } from '../../shared/useSpecimen';
import './tokens.css';
const { state, go } = useSpecimen();

const services = [
  ['Wash & fluff', 28, 'Oat bath, warm towel and brush'],
  ['The tidy', 42, 'Bath, paw trim and fringe trim'],
  ['Full groom', 68, 'The tidy plus a full coat cut'],
];
const choice = useStored('103:service', 1),
  booking = useStored('103:visit', { time: '', service: 0 });
</script>
<template>
  <div class="specimen">
    <a class="skip" href="#content">Skip to content</a>

    <header>✿　18 Clover Lane　 ·　 Tue – Sat　9 to 5　✿</header>
    <nav>
      <button @click="go('start')">Our salon</button><strong>lc.</strong
      ><button @click="go('visit')">My visit</button>
    </nav>
    <main id="content">
      <section>
        <h1>
          {{ state === 'start' ? 'Longdog Club' : state === 'book' ? 'Pick a time' : 'Your visit' }}
        </h1>
        <p>
          {{
            state === 'start'
              ? 'A little spa for dogs of all lengths.'
              : 'Saturday, 12 June · Clover Lane'
          }}
        </p>
        <svg viewBox="0 0 930 280" aria-hidden="true">
          <g stroke="var(--ink)" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
            <path d="M203 147Q76 176 89 56Q115 131 223 124" fill="#bd632a" />
            <path
              d="M166 257V180Q160 111 247 118L622 125Q675 127 669 76C673 6 789 12 792 73L852 89Q871 142 761 143L710 144V256H651Q640 238 669 228L658 198H248L224 257Z"
              fill="#f99549"
            />
            <path d="M665 124l59 26-12 22-60-25Z" fill="var(--accent)" />
            <path d="M713 54C684 -5 622 46 609 103S649 166 682 132Z" fill="#9d4625" />
            <path d="M251 129c-15 74 85 73 92 0M450 132q50 93 110 2" fill="#bc5726" stroke="none" />
            <path d="M740 119q20 27 49 13" fill="none" />
            <ellipse cx="848" cy="87" rx="20" ry="16" fill="var(--ink)" />
            <circle cx="762" cy="74" r="6" fill="var(--ink)" />
            <g fill="var(--surface)" stroke-width="4">
              <path d="M280 121Q245 74 310 68Q323 17 381 47Q432 7 463 68Q542 54 529 124Z" />
              <circle cx="230" cy="56" r="23" />
              <circle cx="523" cy="34" r="14" />
              <circle cx="565" cy="83" r="10" />
            </g>
            <path
              fill="var(--surface)"
              d="M37 125Q39 171 75 174Q38 180 37 225Q33 180 2 174Q35 164 37 125M828 159L839 198L870 204L838 215L828 247L819 215L793 204L819 196Z"
            />
          </g>
        </svg>
      </section>
      <article v-if="state === 'start'">
        <div v-for="(s, i) in services" :key="i">
          <h2>{{ s[0] }}</h2>
          <p>{{ s[2] }}</p>
          <button
            @click="
              choice = i;
              go('book');
            "
          >
            Book · ${{ s[1] }}
          </button>
        </div>
      </article>
      <article v-else-if="state === 'book'">
        <div>
          <h2>{{ services[choice][0] }} · ${{ services[choice][1] }}</h2>
          <p>Choose a slot to {{ booking.time ? 'replace your booking' : 'reserve your bath' }}.</p>
          <button
            v-for="t in ['9 am', '11 am', '2 pm', '4 pm']"
            :key="t"
            :disabled="t === '11 am'"
            @click="
              booking = { time: t, service: choice };
              go('visit');
            "
          >
            {{ t }}{{ t === '11 am' ? ' · full' : '' }}
          </button>
        </div>
      </article>
      <article v-else>
        <div>
          <h2>
            {{
              booking.time
                ? services[booking.service][0] + ' at ' + booking.time
                : 'No appointment yet'
            }}
          </h2>
          <button v-if="booking.time" @click="booking.time = ''">Cancel visit</button
          ><button @click="go('start')">See treatments</button>
        </div>
      </article>
      <footer>
        <h2>Before we get bubbly</h2>
        <details>
          <summary>What should I bring?</summary>
          A lead, a favourite treat and a note about any sensitive spots.
        </details>
        <details>
          <summary>Where do we meet?</summary>
          Come through the side gate beside the pink bicycle. There’s a water bowl on the porch.
        </details>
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
}
header {
  background: var(--ink);
  color: var(--surface);
  padding: 0.65rem;
  font-weight: 700;
}
nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 0 6%;
  padding: 1em 0;
}
strong {
  font: italic 700 3rem var(--display);
}
h1 {
  font-size: clamp(39px, 8.4vw, 134px);
  letter-spacing: -0.08em;
  font-style: italic;
}
section p {
  font-size: clamp(16px, 2vw, 28px);
  margin: 1rem auto;
}
svg {
  width: min(93%, 1030px);
  margin: auto auto -1.5%;
}
article {
  position: relative;
  background: var(--surface);
  border-top: 3px solid;
  display: flex;
  justify-content: center;
  padding: 6rem 4% 4rem;
}
article:before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 40px;
  background: radial-gradient(
      circle at 50% 0,
      var(--accent) 31px,
      var(--ink) 32px 34px,
      transparent 35px
    )
    50% 0/70px 100%;
}
article div {
  flex: 1;
  padding: 1rem;
}
article div + div {
  border-left: 2px dashed;
}
h2 {
  font-size: clamp(26px, 2.6vw, 44px);
  margin-bottom: 1rem;
  letter-spacing: -0.05em;
}
article button {
  background: var(--page);
  border: 2px solid;
  border-radius: 50px;
  margin: 1rem 0.4rem 0;
}
button:disabled {
  background: #ddd;
}
footer {
  padding: 3rem 6%;
  max-width: 800px;
  margin: auto;
}
details {
  text-align: left;
  border-top: 1px solid;
  padding: 1rem;
}
summary {
  font-weight: bold;
}
@media (max-width: 720px) {
  nav {
    margin: 0 2%;
  }
  article {
    display: block;
    padding-top: 3.5rem;
  }
  article div + div {
    border: 0;
    border-top: 2px dashed;
  }
  header {
    font-size: 0.83rem;
  }
  nav button {
    padding: 0.4rem;
  }
}
</style>
