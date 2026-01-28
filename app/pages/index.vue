<script setup>
const mySocials = [
  {
    name: 'Github',
    url: 'https://github.com/yourprofile',
    icon: 'M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.03 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.137 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/yourprofile',
    icon: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a2.7 2.7 0 0 0-2.7-2.7c-1.2 0-2.1.7-2.5 1.4v-1.1h-2.5v7.7h2.5v-4.1a1.4 1.4 0 0 1 1.4-1.4 1.4 1.4 0 0 1 1.4 1.4v4.1h2.4M8.1 18.5v-7.7H5.5v7.7h2.6m-1.3-8.8c.9 0 1.6-.7 1.6-1.6s-.7-1.6-1.6-1.6-1.6.7-1.6 1.6.7 1.6 1.6 1.6z',
  },
]

const { data: projects } = await useAsyncData('projects', () =>
  queryCollection('projects').order('order', 'ASC').limit(10).all(),
)
</script>

<template>
  <main>
    <header id="site-header">
      <waves-top-wave />
    </header>
    <section id="the-hero" class="section">
      <div class="container">
        <div id="logo-and-socials">
          <the-word-mark id="name" />
          <social-links :links="mySocials" />
        </div>
        <div id="descriptor">
          <p>
            <span class="keyword">Senior Full-Stack Engineer</span> with 15+
            years of experience turning complex architectural puzzles into
            seamless digital products. Whether it's architecting enterprise
            <span class="keyword">WordPress</span> ecosystems or scaling modern
            apps with <span class="keyword">Nuxt</span> and
            <span class="keyword">Laravel</span>, I build systems that look as
            good as they perform.
          </p>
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
  padding: 24vh 0 20vh;
  .container {
    display: flex;
    flex-direction: row;
    gap: 4rem 5%;
    justify-content: space-between;
  }
}
#logo-and-socials {
  position: relative;
  z-index: 1;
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
  margin: -8px 0 0;
  max-width: 50rem;
  font-size: 2.2rem;
  letter-spacing: -0.01em;
  text-align: left;

  color: rgba(255, 255, 255, 0.7); // Muted default text
  line-height: 1.25;
  font-weight: 400;

  .keyword {
    /* 1. Weight Bump */
    font-weight: 700;

    /* 2. Color Shift - Lightened version of --wave-4 for legibility */
    color: #a4b1cd;

    /* 3. Subtle Luminous Glow */
    text-shadow: 0 0 15px rgba(38, 46, 58, 0.4);

    /* 4. Smooth Transition for any future hover states */
    transition: color 0.3s ease;

    &:hover {
      color: #ffffff;
    }
  }

  @media screen and (min-width: 768px) {
  }
  p {
    margin: 0;
  }
  .descriptor-links {
  }
}
</style>
