<script setup lang="ts">
import { computed, ref } from 'vue';
import { useSpecimen, useStored } from '../../shared/useSpecimen';
import './tokens.css';
const { state, go } = useSpecimen();

const inks = ['Coral', 'Gold', 'Blue'],
  colours = ['#ff7866', '#fbc144', '#7aa4ff'];
const note = useStored('106:note', {
  to: 'Dear Bea,',
  body: 'The sea is warm and the post is slow. Wish you were here!',
  ink: 0,
});
const box = useStored<(typeof note.value)[]>('106:box', []);
function save() {
  box.value.unshift({ ...note.value });
  go('drawer');
}
</script>
<template>
  <div class="specimen">
    <a class="skip" href="#content">Skip to content</a>

    <header>
      <button @click="go('start')">Slow Post ✎</button
      ><button @click="go('drawer')">Draft drawer · {{ box.length }}</button>
    </header>
    <main id="content">
      <section v-if="state !== 'drawer'">
        <figure>
          <h1>{{ state === 'proof' ? 'Ready to file?' : 'Hello from the coast!' }}</h1>
          <svg viewBox="0 0 400 277" aria-hidden="true">
            <circle cx="275" cy="108" r="93" fill="#ffda78" />
            <path d="M0 178q56-55 104 0t96 0t96 0t104 0v99H0Z" fill="#96deda" />
            <g stroke="var(--ink)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M290 135l-8-62m42 57 27-61" fill="none" />
              <circle cx="281" cy="70" r="10" />
              <circle cx="353" cy="64" r="10" />
              <path
                d="M42 236Q49 215 202 202Q258 202 258 144C258 61 382 90 354 165Q327 246 235 246H54Z"
                fill="#fff0b5"
              />
              <path d="M283 138q14 26 34 0" fill="none" />
              <circle cx="333" cy="144" r="8" fill="#ff958d" stroke="none" />
              <circle cx="160" cy="141" r="88" :fill="colours[note.ink]" />
              <path
                d="M184 226C72 228 64 87 156 83C233 78 238 191 169 189C115 189 119 124 151 125Q182 123 165 151"
                fill="none"
              />
              <path d="M26 66l89-35 25 56-86 39Z" fill="white" />
              <path d="M29 67l60 14 25-47" fill="none" />
            </g></svg
          ><b>SLOW POST　/　No. 06</b>
        </figure>
        <article v-if="state === 'start'">
          <label>To<input v-model="note.to" maxlength="32" /></label
          ><label>Message<textarea v-model="note.body" rows="5" maxlength="135"></textarea></label
          ><small>{{ note.body.length }} / 135</small>
        </article>
        <article v-else>
          <h2>{{ note.to }}</h2>
          <p>{{ note.body }}</p>
        </article>
      </section>
      <article class="box" v-else>
        <h1>Draft drawer</h1>
        <p v-if="!box.length">File a proof here to keep a copy.</p>
        <div v-for="(d, i) in box" :key="i">
          <h2>{{ d.to }}</h2>
          <p>{{ d.body }}</p>
          <button
            @click="
              note = { ...d };
              go('start');
            "
          >
            Reopen</button
          ><button @click="box.splice(i, 1)">Discard</button>
        </div>
      </article>
      <footer v-if="state === 'start'">
        <b>Shell ink</b
        ><button
          v-for="(ink, i) in inks"
          :key="i"
          :aria-pressed="note.ink === i"
          @click="note.ink = i"
        >
          {{ ink }}</button
        ><button class="seal" :disabled="!note.to.trim() || !note.body.trim()" @click="go('proof')">
          Preview postcard →
        </button>
      </footer>
      <footer v-else>
        <button @click="go('start')">Back to writing</button
        ><button class="seal" v-if="state === 'proof'" @click="save">File a copy</button>
      </footer>
      <aside>From the desk of Otto, coastal postmaster　♡　Drafts stay on this device.</aside>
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
  background:
    linear-gradient(#24666619 1px, transparent 1px),
    linear-gradient(90deg, #24666619 1px, transparent 1px), var(--page);
  background-size: 28px 28px;
  padding: 0 5% 3rem;
}
header,
footer {
  display: flex;
  align-items: center;
  gap: 0.6em;
  flex-wrap: wrap;
  justify-content: center;
}
header {
  justify-content: space-between;
  margin: auto;
  max-width: 1200px;
  padding: 2rem 0;
}
header button:first-child {
  font: 700 2.7rem var(--display);
  padding: 0;
}
header button:last-child,
.seal {
  background: var(--ink);
  color: white;
  border-radius: 8px;
}
main {
  max-width: 1120px;
  margin: 3rem auto;
}
section,
.box {
  display: grid;
  grid-template-columns: 1fr 1fr;
  rotate: -2deg;
  padding: 4%;
  border: 13px solid transparent;
  background:
    linear-gradient(var(--surface), var(--surface)) padding-box,
    repeating-linear-gradient(
        135deg,
        var(--accent) 0 24px,
        white 24px 40px,
        var(--ink) 40px 64px,
        white 64px 80px
      )
      border-box;
  box-shadow: 0 18px 30px #1739653b;
}
figure {
  margin: 0;
  text-align: center;
  padding-right: 7%;
  border-right: 2px solid;
}
h1 {
  font-size: clamp(40px, 5vw, 74px);
  color: #b43223;
}
h2 {
  font-size: 2.2rem;
}
svg {
  margin: 1rem auto;
}
article {
  padding: 5% 0 0 9%;
  min-width: 0;
}
input,
textarea,
p {
  display: block;
  width: 100%;
  border: none;
  color: inherit;
  font: 700 1.85rem/42px var(--display);
  background: repeating-linear-gradient(transparent 0 41px, #9aadc0 41px 42px);
  margin-bottom: 1rem;
  white-space: pre-wrap;
}
label {
  font-weight: bold;
}
footer {
  margin: 4rem 0 2rem;
}
footer button[aria-pressed='true'] {
  background: var(--surface);
  border-radius: 50%;
}
.seal:disabled {
  opacity: 0.6;
}
.box {
  display: block;
  rotate: 0;
}
.box div {
  border-bottom: 1px solid;
  padding: 1rem 0;
}
aside {
  text-align: center;
}
@media (max-width: 740px) {
  section {
    display: block;
    rotate: 0;
    border-width: 8px;
  }
  figure {
    padding: 0;
    border: none;
  }
  article {
    padding: 4%;
  }
  main,
  footer {
    margin: 1rem auto;
  }
  header {
    padding: 1rem 0;
  }
  header button:first-child {
    font-size: 1.9rem;
  }
  svg {
    max-height: 175px;
  }
}
</style>
