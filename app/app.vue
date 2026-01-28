<template>
  <main id="about">
    <waves-top-wave />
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
            <nuxt-link class="link" href="https://www.linkedin.com/in/tsimpson/"
              >LinkedIn</nuxt-link
            >
          </li>
        </ul>
      </div>
    </div>
    
    <waves-bottom-wave />
  </main>

  <div class="portfolio-grid">
      <article class="project-card">
          <div class="inset-hero">
            <img src="" alt="projecttitle" loading="lazy" />
          </div>
          <div class="card-content">
            <h1>project name</h1>
            <p>me</p>
            <ul class="tech-pills">
           
            </ul>
          </div>
        </article>
    </div>
</template>

<style lang="scss" scoped>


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
      
      h3 { font-weight: 600; color: var(--white); }
      p { color: rgba(255, 255, 255, 0.7); font-size: 0.9rem; }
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
#about {
  padding-top: 30vh;
  padding-bottom: 30vh;
  min-height: 40vh;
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
