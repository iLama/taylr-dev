<script setup lang="ts">
interface SocialLink {
  name: string
  url: string
  icon: string
}

const title = 'Taylor Simpson | Senior Full-Stack Engineer'
const description =
  'Senior Full-Stack Engineer specializing in scalable Nuxt, Laravel, and WordPress architectures.'
const url = 'https://taylr.dev'
const image = 'https://taylr.dev/assets/images/social-share.jpg'

// 2. Apply Meta Tags (The "Look" on Socials)
useSeoMeta({
  title,
  description,

  // Open Graph (Facebook, LinkedIn, Slack)
  ogTitle: title,
  ogDescription: description,
  ogUrl: url,
  ogImage: image,
  ogType: 'website',
  ogSiteName: 'Taylor Simpson',

  // Twitter / X
  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: image,
  // twitterCreator: '@yourhandle', // Optional
})

// 3. Schema.org JSON-LD (The "Knowledge Graph" Card)
useHead({
  link: [{ rel: 'canonical', href: url }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Taylor Simpson',
        url: url,
        jobTitle: 'Senior Full-Stack Engineer',
        image: image,
        sameAs: [
          'https://github.com/iLama',
          'https://www.linkedin.com/in/tsimpson/',
          'https://www.instagram.com/llama_armada/',
        ],
        knowsAbout: [
          'Vue.js',
          'Nuxt',
          'Laravel',
          'WordPress',
          'System Architecture',
          'PHP',
        ],
      }),
    },
  ],
})

// 1. Data: Social Links
const mySocials: SocialLink[] = [
  {
    name: 'Github',
    url: 'https://github.com/iLama',
    icon: 'M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.03 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.137 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/tsimpson/',
    icon: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a2.7 2.7 0 0 0-2.7-2.7c-1.2 0-2.1.7-2.5 1.4v-1.1h-2.5v7.7h2.5v-4.1a1.4 1.4 0 0 1 1.4-1.4 1.4 1.4 0 0 1 1.4 1.4v4.1h2.4M8.1 18.5v-7.7H5.5v7.7h2.6m-1.3-8.8c.9 0 1.6-.7 1.6-1.6s-.7-1.6-1.6-1.6-1.6.7-1.6 1.6.7 1.6 1.6 1.6z',
  },
]

// 2. Data: Projects
const { data: projects } = await useAsyncData('projects', () =>
  queryCollection('projects').order('order', 'ASC').limit(6).all(),
)
// Fetch Work Items
const { data: workData } = await useAsyncData('work', () =>
  queryCollection('work').first(),
)

// Access the 'history' property directly from the schema
const workHistory = computed(() => workData.value?.history || [])
</script>

<template>
  <div class="page-wrapper">
    <header id="site-header">
      <waves-top-wave />
    </header>

    <main>
      <section id="the-hero" class="section">
        <div class="container">
          <h1 class="is-sr-only">Taylor Simpson</h1>
          <div class="profile-block">
            <the-word-mark class="profile-logo" />
            <social-links class="desktop-socials" :links="mySocials" />
          </div>

          <div class="bio-block">
            <p>
              <span class="keyword">Senior Full-Stack Engineer</span> with 15+
              years of experience turning complex architectural puzzles into
              seamless digital products. Whether it's architecting enterprise
              <span class="keyword">WordPress</span> ecosystems or scaling
              modern apps with <span class="keyword">Nuxt</span> and
              <span class="keyword">Laravel</span>, I build systems that look as
              good as they perform.
            </p>
            <social-links class="mobile-socials" :links="mySocials" />
          </div>
        </div>
      </section>

      <section id="the-projects" class="section" aria-label="Selected Projects">
        <div class="container">
          <h2 class="is-sr-only">Selected Projects</h2>
          <div class="projects-grid">
            <projects-card
              v-for="project in projects"
              :key="project.path"
              :project="project"
            />
          </div>
        </div>
      </section>

      <section id="the-work" class="section">
        <div class="container">
          <h2 class="section-title is-sr-only">Experience</h2>
          <div class="work-grid">
            <work-item
              v-for="(job, index) in workHistory"
              :key="index"
              :item="job"
            />
          </div>
        </div>
      </section>
    </main>

    <footer id="site-footer">
      <waves-bottom-wave />
    </footer>
    <div id="dont-you-dare" class="footer-danger-zone">
      <ToyBoxDoNotClick />
    </div>
  </div>
</template>

<style lang="scss" scoped>
/* --- Global Layout --- */
.page-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh; /* iOS Safari fix - dynamic viewport height */
}

#site-header {
  position: relative;
  height: 110px;
  max-height: 24vh;
  z-index: 0;
  @media screen and (min-width: 1152px) {
    height: 160px;
  }
}

#site-footer {
  position: relative;
  height: 118px;
  max-height: 24vh;
  margin-top: 5rem;
  z-index: 0;
  @media screen and (min-width: 1152px) {
    height: 240px;
  }
}

/* --- Hero Section --- */
#the-hero {
  padding: 14vh 0 8rem;
  padding: 14dvh 0 8rem; /* iOS Safari fix */
  position: relative;
  z-index: 10;

  @media screen and (min-width: 720px) {
    padding: 16vh 0;
    padding: 16dvh 0; /* iOS Safari fix */
  }

  .container {
    display: flex;
    flex-direction: column;
    gap: 4rem 5%;
    justify-content: space-between;

    @media screen and (min-width: 720px) {
      flex-direction: row;
    }
  }
}

/* Column 1: Profile & Logo */
.profile-block {
  position: relative;
  width: 80%;
  margin: auto;

  .desktop-socials {
    display: none;
    @media screen and (min-width: 720px) {
      display: block;
      margin: 2rem 0 0 3.2rem;
    }
  }

  @media screen and (min-width: 720px) {
    width: clamp(250px, 32vw, 352px);
    margin: 0;
    flex-shrink: 0;
    text-align: center;
  }
}

/* Column 2: Biography */
.bio-block {
  font-size: clamp(1.5rem, 0.625rem + 1.97vw, 2.2rem);
  letter-spacing: -0.01em;
  text-align: left;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.25;
  font-weight: 400;
  margin: 0 auto;
  @media screen and (min-width: 720px) {
    margin: -8px 0 0;
    max-width: 50rem;
    padding: 0;
    flex: 1;
    width: 100%;
  }

  p {
    margin-top: 0;
  }

  .mobile-socials {
    display: block;
    margin-top: 2rem;
    margin-left: 0; /* Restored reset */
    @media screen and (min-width: 720px) {
      display: none;
    }
  }

  .keyword {
    font-weight: 700;
    color: #a4b1cd;
    text-shadow: 0 0 15px rgba(38, 46, 58, 0.4);
    transition: color 0.3s ease;

    &:hover {
      color: #ffffff;
    }
  }
}

/* --- Projects Section --- */
#the-projects {
  min-height: 100vh;
  min-height: 100dvh; /* iOS Safari fix */

  .container {
    max-width: 1440px;
  }

  .projects-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: clamp(1.75rem, 2vw, 2.5rem);
    margin: 0 auto;

    /* Tablet: 2 Columns */
    @media screen and (min-width: 720px) {
      grid-template-columns: repeat(2, 1fr);
    }

    /* Desktop: 3 Columns */
    @media screen and (min-width: 1280px) {
      grid-template-columns: repeat(3, 1fr);
    }
  }
}

/* --- Work Section --- */
#the-work {
  margin: 12rem 0 4rem 0;
  .container {
    max-width: 1440px;
    margin: 0 auto;
    padding: 0 5%;
  }

  .section-title {
    font-size: clamp(2rem, 5vw, 3rem);
    margin-bottom: 4rem;
    color: #fff;
    text-align: left;

    @media screen and (min-width: 720px) {
      padding-left: 1rem;
    }
  }

  .work-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 3rem;

    /* Tablet/Desktop: 2 Columns */
    @media screen and (min-width: 720px) {
      grid-template-columns: repeat(2, 1fr);
      column-gap: clamp(2rem, 5vw, 6rem);
      row-gap: 4rem;
    }
  }
}

/* --- Super Secret Forbidden Zone --- */
.footer-danger-zone {
  padding: 4rem 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #222a37; /* Slightly darker than the rest of the site */
}
</style>
