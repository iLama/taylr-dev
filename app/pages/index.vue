<script setup>
// In Nuxt 4 / Content v3, we use the collection-based query
const { data: projects } = await useAsyncData('projects', () =>
  queryCollection('projects')
    .where('featured', '=', true)
    .order('order', 'ASC')
    .limit(6)
    .all()
)
</script>

<template>
  <main>
    <header id="site-header">
      <waves-top-wave />
    </header>
    <section id="the-hero" class="section">
      <div class="container">
        <img
          id="name"
          src="/assets/images/logo.svg"
          alt="Taylor Simpson"
          width="352"
          height="137"
        />
        <div id="descriptor">
          <p>
            A full-stack web developer working on startups, websites, and
            everything in between for more than a decade.
          </p>
          <ul class="descriptor-links">
            <li class="link-item">
              <nuxt-link class="link" href="https://github.com/ilama"
                >Github</nuxt-link
              >
            </li>
            <li class="link-item">
              <nuxt-link
                class="link"
                href="https://www.linkedin.com/in/tsimpson/"
                >LinkedIn</nuxt-link
              >
            </li>
          </ul>
        </div>
      </div>
    </section>
    <section id="the-projects" class="section">
      <div class="portfolio-container">
        <section class="grid-layout">
          <ProjectsCard
            v-for="project in projects"
            :key="project.path"
            :project="project"
          />
        </section>
      </div>
    </section>
    <footer id="site-footer">
      <waves-bottom-wave />
    </footer>
  </main>
</template>

<style lang="scss" scoped>
#the-projects {
  min-height: 100vh;
}
.grid-layout {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.5rem;
  // Standard centering for your 6-pack
  max-width: 1440px; // Matches your SVG viewBox width
  margin: 0 auto;
}
.site-header {
}
#site-footer {
  position: fixed;
  height: 280px;
  max-height: 24vh;
  bottom: 0;
  bottom: 0;
  left: 0;
  right: 0;
}

.portfolio-grid {
  --bg: #171717;
  --white: #ffffff;
  --gray-25: #252525;
  --card-border: rgba(255, 255, 255, 0.15);
  --card-bg: #262e3a;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  perspective: 1000px; // Required for the 3D tilt

  .project-card {
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: 16px;
    padding: 1.5rem;
    transition: transform 0.1s ease-out;
    transform-style: preserve-3d;

    &:hover {
      border-color: var(--white); // Sharpen on hover
    }

    .inset-hero {
      background: var(--gray-25);
      border-radius: 12px;
      aspect-ratio: 16 / 9;
      overflow: hidden;
      box-shadow: inset 0 4px 12px rgba(0, 0, 0, 0.5);
      transform: translateZ(20px); // Native "pop" effect

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0.9;
      }
    }

    .card-content {
      margin-top: 1.5rem;

      h3 {
        font-weight: 600;
        color: var(--white);
      }
      p {
        color: rgba(255, 255, 255, 0.7);
        font-size: 0.9rem;
      }
    }

    .tech-pills {
      display: flex;
      gap: 0.5rem;
      list-style: none;
      padding: 0;

      li {
        font-size: 0.7rem;
        border: 1px solid var(--card-border);
        padding: 2px 8px;
        border-radius: 100px;
        text-transform: uppercase;
      }
    }
  }
}
#the-hero {
  min-height: 40vh;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1;
  .container {
    // transform: scale(1.7); //quick and dirty resizing, will fix later
    max-width: 50.5rem;
    margin: 0 auto;
  }
}
#name {
  width: 22rem;
  height: auto;
  margin: 0 auto;
  display: block;
  @media screen and (min-width: 768px) {
    margin: 0;
  }
}
#descriptor {
  margin: 2rem auto 0;
  max-width: 42.875rem;
  font-weight: normal;
  font-size: 2.25rem;
  letter-spacing: -0.01em;
  line-height: 1.2;
  text-align: center;
  color: #fff;

  @media screen and (min-width: 768px) {
    margin-top: -1.125rem;
    margin-left: 7.825rem;
    text-align: left;
  }
  p {
    margin: 0;
  }
  .descriptor-links {
    list-style: none;
    margin: 2rem auto 0;
    padding: 0;
    display: flex;
    flex-direction: row;
    justify-content: center;
    @media screen and (min-width: 768px) {
      margin-top: 0.75rem;
      justify-content: flex-start;
    }
    .link-item {
      font-weight: normal;
      font-size: 1.625rem;
      letter-spacing: -0.01em;
      line-height: 1.5;
      text-align: left;
      color: #fff;
      &:not(:first-of-type) {
        &::before {
          content: '\00a0\00a0|\00a0\00a0';
        }
      }
    }
    .link {
      font-weight: normal;
      font-size: 1.625rem;
      letter-spacing: -0.01em;
      line-height: 1.5;
      text-align: left;
      color: #fff;
      text-decoration: none;
      position: relative;
      &::before {
        content: '';
        position: absolute;
        width: 100%;
        height: 2px;
        border-radius: 2px;
        background-color: #fff;
        bottom: 0.12em;
        left: 0;
        transform-origin: right;
        transform: scaleX(0);
        transition: transform 0.3s ease-in-out;
      }
      &:hover {
        &::before {
          transform-origin: left;
          transform: scaleX(1);
        }
      }
    }
  }
}
</style>
