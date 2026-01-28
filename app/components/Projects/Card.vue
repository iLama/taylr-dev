<script setup>
const props = defineProps(['project']);
const card = ref(null);

const handleMouseMove = (e) => {
  if (!card.value) return;

  const { left, top, width, height } = card.value.getBoundingClientRect();

  // Mouse coordinates relative to the card
  const x = e.clientX - left;
  const y = e.clientY - top;

  // Rotation calculation (-0.5 to 0.5 range)
  const xPct = (x / width - 0.5);
  const yPct = (y / height - 0.5);

  // Set the variables on the card element
  card.value.style.setProperty('--mouse-x', `${x}px`);
  card.value.style.setProperty('--mouse-y', `${y}px`);
  card.value.style.setProperty('--ry', `${(xPct * 3).toFixed(2)}deg`);
  card.value.style.setProperty('--rx', `${(yPct * -3).toFixed(2)}deg`);
  card.value.style.setProperty('--spotlight-opacity', '1');
};

const resetInteraction = () => {
  if (!card.value) return;
  // Reset tilt and hide the spotlight
  card.value.style.setProperty('--rx', '0deg');
  card.value.style.setProperty('--ry', '0deg');
  card.value.style.setProperty('--spotlight-opacity', '0');
};
</script>
<template>
  <div
    ref="card"
    class="project-card"
    @mousemove="handleMouseMove"
    @mouseleave="resetInteraction"
  >
    <div class="inset-hero">
      <NuxtImg
        :src="project.image"
        :alt="project.title"
        width="800"
        height="450"
        format="webp"
      />
    </div>

    <div class="card-body">
      <h3>{{ project.title }}</h3>
      <p>{{ project.description }}</p>

      <div class="tech-pills">
        <span v-for="tech in project.stack" :key="tech">{{ tech }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.project-card {
  --rx: 0deg;
  --ry: 0deg;
  --mouse-x: 50%;
  --mouse-y: 50%;
  --spotlight-opacity: 0;

  display: block;
  background: var(--card-bg); /* Updated to #131313 */
  border: 1px solid var(--card-border);
  border-radius: 16px;
  padding: 0.5rem;
  position: relative;
  overflow: hidden;
  text-decoration: none;
  transition:
    transform 0.15s ease-out,
    border-color 0.3s ease;

  transform: perspective(1000px) rotateX(var(--rx)) rotateY(var(--ry));
  transform-style: preserve-3d;
  will-change: transform;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    /* Spotlight stays behind content */
    background: radial-gradient(
      600px circle at var(--mouse-x) var(--mouse-y),
      rgba(38, 46, 58, 0.35),
      /* Wave 4 based glow */ transparent 70%
    );
    z-index: 1;
    pointer-events: none;
    opacity: var(--spotlight-opacity);
    transition: opacity 0.4s ease;
  }

  &:hover {
    border-color: var(--card-border-hover);
  }

  .inset-hero {
    position: relative;
    z-index: 2;
    background: var(--wave-1); /* #1f222d */
    border-radius: 12px;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    box-shadow: inset 0 4px 20px rgba(0, 0, 0, 0.8);
    transform: translateZ(40px);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .card-body {
    position: relative;
    z-index: 3;
    padding: 1rem 1.5rem;
    h3 {
      color: var(--text-main);
      margin: 0 0 0.5rem 0;
      font-size: 1.25rem;
      font-weight: 600;
    }

    p {
      color: rgba(255, 255, 255, 0.6);
      font-size: 0.95rem;
      line-height: 1.6;
      margin: 0;
    }
  }

  .tech-pills {
    position: relative;
    z-index: 3;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 1.5rem;

    span {
      background: var(--wave-2); /* Using slightly lighter wave for contrast */
      border: 1px solid var(--wave-4);
      color: rgba(255, 255, 255, 0.9);
      font-size: 0.7rem;
      padding: 4px 12px;
      border-radius: 6px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
  }
}
</style>
