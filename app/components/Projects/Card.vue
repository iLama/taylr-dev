<script setup>
const props = defineProps({
  project: {
    type: Object,
    required: true
  }
});
const bounds = { x: 0, y: 0 };

const prefabs = {
  website: 'View Website',
  component: 'View Component',
  laravel: 'View Repository',
  nuxt: 'View Live Demo',
  default: 'View Project'
};

const ctaLabel = computed(() => {
  if (props.project.cta) return props.project.cta;
  return prefabs[props.project.type] || prefabs.default;
});

const handleMouseEnter = (e) => {
  const el = e.currentTarget;
  // CALCULATION: Happens ONCE when you enter the card.
  const rect = el.getBoundingClientRect();
  bounds.x = rect.left;
  bounds.y = rect.top;

  el.style.setProperty('--spotlight-opacity', '1');
};

const handleMouseMove = (e) => {
  const el = e.currentTarget;
  // RENDER: Uses cached math. Zero layout thrashing.
  const x = e.clientX - bounds.x;
  const y = e.clientY - bounds.y;

  el.style.setProperty('--mouse-x', `${x}px`);
  el.style.setProperty('--mouse-y', `${y}px`);
};

const handleMouseLeave = (e) => {
  const el = e.currentTarget;
  el.style.setProperty('--spotlight-opacity', '0');
};
</script>

<template>
  <NuxtLink
    :to="project.link"
    target="_blank"
    rel="noopener noreferrer"
    class="project-card"
    @mouseenter="handleMouseEnter"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
  >
    <div class="inset-hero">
      <NuxtImg
        :src="project.image"
        :alt="project.title + ' Screenshot'"
        width="800"
        height="450"
        format="webp"
        loading="lazy"
      />
    </div>

    <div class="card-body">
      <h3>{{ project.title }}</h3>
      <p>{{ project.description }}</p>

      <ul class="tech-pills">
        <li v-for="tech in project.stack" :key="tech">{{ tech }}</li>
      </ul>

      <div class="cta-label">
        {{ ctaLabel }}
        <svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <line x1="7" y1="17" x2="17" y2="7" />
          <polyline points="7 7 17 7 17 17" />
        </svg>
      </div>
    </div>
  </NuxtLink>
</template>

<style scoped lang="scss">
.project-card {
  --mouse-x: 50%;
  --mouse-y: 50%;
  --spotlight-opacity: 0;

  display: flex;
  flex-direction: column;
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 16px;
  padding: 0.5rem;
  position: relative;
  overflow: hidden;
  text-decoration: none;
  transition: border-color 0.3s ease;

  /* Spotlight Effect */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(
      600px circle at var(--mouse-x) var(--mouse-y),
      rgba(38, 46, 58, 0.45),
      transparent 70%
    );
    z-index: 1;
    pointer-events: none;
    opacity: var(--spotlight-opacity);
    transition: opacity 0.4s ease;
  }

  /* Only apply hover logic on devices that support it */
  @media (hover: hover) {
    &:hover {
      border-color: var(--card-border-hover);

      .inset-hero::after {
        background-color: rgba(0, 0, 0, 0);
      }

      .card-body .cta-label {
        color: #ffffff !important;
        letter-spacing: 0.15em;

        svg {
          stroke: #ffffff !important;
          transform: translate(3px, -3px);
        }
      }
    }
  }

  .inset-hero {
    position: relative;
    z-index: 2;
    background: var(--wave-1);
    border-radius: 12px;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    box-shadow: inset 0 4px 20px rgba(0, 0, 0, 0.8);

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      background-color: rgba(19, 23, 31, 0.15);
      transition: background-color 0.4s ease;
      pointer-events: none;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .card-body {
    position: relative;
    z-index: 3;
    padding: 1.25rem 1rem 1rem;
    display: flex;
    flex-direction: column;
    flex-grow: 1;

    h3 {
      color: var(--text-main);
      margin: 0 0 1rem 0;
      font-size: 1.75rem;
      line-height: 1.2;
      font-weight: 600;
    }

    p {
      color: #ffffff;
      font-size: 1.2rem;
      line-height: 1.25;
      margin: 0 0 1.5rem;

      @media screen and (min-width: 768px) {
        max-width: 35ch;
      }
    }

    .tech-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 0 0 2rem 0;
      padding: 0;
      list-style: none;

      li {
        background: rgba(38, 46, 58, 0.25);
        border: 1px solid rgba(164, 177, 205, 0.15);
        color: rgba(255, 255, 255, 0.75);
        font-size: 0.75rem;
        padding: 4px 10px;
        border-radius: 4px;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        font-weight: 700;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

        @media (hover: hover) {
          &:hover {
            background: rgba(38, 46, 58, 0.6);
            border-color: rgba(255, 255, 255, 0.4);
            color: #ffffff;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
          }
        }
      }
    }

    .cta-label {
      margin-top: auto;
      font-size: 0.86rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: rgba(255, 255, 255, 0.35);
      display: flex;
      align-items: center;
      gap: 8px;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

      svg {
        stroke: rgba(255, 255, 255, 0.35);
        transition:
          transform 0.3s ease,
          stroke 0.3s ease;
      }
    }
  }
}
</style>
