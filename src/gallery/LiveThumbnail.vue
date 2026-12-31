<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
const props = defineProps<{ url: string; phone?: boolean }>();
const host = ref<HTMLSpanElement>();
const width = computed(() => (props.phone ? 390 : 1440));
const height = computed(() => (props.phone ? 844 : 1000));
const available = ref(0);
let observer: ResizeObserver | undefined;
onMounted(() => {
  observer = new ResizeObserver(([entry]) => {
    available.value = entry.contentRect.width;
  });
  observer.observe(host.value!);
});
onUnmounted(() => observer?.disconnect());
</script>
<template>
  <span
    ref="host"
    class="live-thumbnail"
    :style="{ aspectRatio: width + '/' + height, maxWidth: phone ? '258px' : undefined }"
    inert
    aria-hidden="true"
  >
    <iframe
      loading="lazy"
      title="Live design thumbnail"
      tabindex="-1"
      :src="url"
      :style="{
        width: width + 'px',
        height: height + 'px',
        transform: 'scale(' + available / width + ')',
      }"
    />
  </span>
</template>
<style scoped>
.live-thumbnail {
  display: block;
  position: relative;
  width: 100%;
  overflow: hidden;
  pointer-events: none;
}
iframe {
  position: absolute;
  inset: 0;
  transform-origin: top left;
  border: 0;
  max-width: none;
}
</style>
