<template>
  <div class="download-page antialiased selection:bg-indigo-500/30 selection:text-white">
    <div class="container md:px-8">
      <!-- Hero -->
      <section class="section hero">
        <div class="hero-blobs">
          <div class="hero-blob hero-blob--indigo"></div>
          <div class="hero-blob hero-blob--fuchsia"></div>
        </div>

        <div class="hero-grid" style="margin-top: 120px;">
          <div class="hero-left">
            <div class="badge shadow-sm"><span class="dot"></span>New version v1.0 · Available now</div>
            <h1 class="title tracking-tight">LOMLOM <span class="title-gradient inline-block">your watch companion</span></h1>
            <p class="subtitle">Discover · Track · Share movies & shows. An all‑in‑one way to discover, track, and share—make every minute of watching count.</p>
            <div class="actions">
              <a href="#download" class="btn btn-primary shadow-md hover:shadow-lg hover:-translate-y-0.5 transition">Download now</a>
              <!-- <NuxtLink class="btn btn-outline hover:-translate-y-0.5 transition">Browse first</NuxtLink> -->
            </div>
            <ul class="feature-bullets">
              <li><span class="dot small"></span> No ads</li>
              <li><span class="dot small"></span> Free to use</li>
              <li><span class="dot small"></span> Responsive design</li>
            </ul>
          </div>

          <div class="hero-right">
            <div class="screenshot-shell shadow-2xl">
              <div class="screenshot-container">
                <div class="screenshot-grid"></div>
                <div class="screenshot-glow"></div>
                <div class="screenshot-content">
                  <img src="/preview.jpg" />
                </div>
              </div>
            </div>
            <div class="hero-accent hero-accent--left"></div>
            <div class="hero-accent hero-accent--right"></div>
          </div>
        </div>
      </section>

      <!-- Features -->
      <section class="section features">
        <h2 class="section-title">Key Features</h2>
        <p class="section-subtitle">Bring content discovery and time management together.</p>
        <div class="cards">
          <div class="card transition-shadow hover:shadow-lg">
            <h3 class="card-title">Smart Schedule</h3>
            <p class="card-desc">Auto-sync airing times so you never miss an episode.</p>
          </div>
          <div class="card transition-shadow hover:shadow-lg">
            <h3 class="card-title">Advanced Search</h3>
            <p class="card-desc">Filter by genre, year, rating, and more to find content fast.</p>
          </div>
          <div class="card transition-shadow hover:shadow-lg">
            <h3 class="card-title">Personalized Recommendations</h3>
            <p class="card-desc">Recommendations based on your history and preferences.</p>
          </div>
          <div class="card transition-shadow hover:shadow-lg">
            <h3 class="card-title">Multi‑dimensional Sorting</h3>
            <p class="card-desc">View by popularity, rating, latest updates, and more.</p>
          </div>
          <div class="card transition-shadow hover:shadow-lg">
            <h3 class="card-title">Cross‑platform Experience</h3>
            <p class="card-desc">Consistent across desktop and mobile, with cloud sync.</p>
          </div>
          <div class="card transition-shadow hover:shadow-lg">
            <h3 class="card-title">Privacy‑first</h3>
            <p class="card-desc">Minimal data collection with local‑first support.</p>
          </div>
        </div>
      </section>

      <!-- Download -->
      <section id="download" class="section download">
        <div class="download-grid">
          <!-- <div class="card qr transition-shadow hover:shadow-lg"> -->
            <!-- <h3 class="card-title">Scan to Download</h3> -->
            <!-- <p class="card-desc">Scan the QR code with your phone to install quickly.</p> -->
            <!-- <div class="qr-items"> -->
              <!-- <div class="qr-item"> -->
                <!-- <img src="/qr-android.png" alt="Android QR" class="qr-image" /> -->
                <!-- <p class="qr-caption">Download for Android</p> -->
              <!-- </div> -->
              <!-- <div class="qr-item"> -->
                <!-- <img src="/qr-ios.png" alt="iOS QR" class="qr-image" /> -->
                <!-- <p class="qr-caption">Download for iOS</p> -->
              <!-- </div> -->
            <!-- </div> -->
          <!-- </div> -->

          <div class="card direct transition-shadow hover:shadow-lg">
            <div>
              <h3 class="card-title">Direct Download</h3>
              <p class="card-desc">On desktop? Use the buttons below to send to your phone or download directly.</p>
            </div>
            <div class="actions wrap" style="cursor: pointer">
              <div @click="showComingSoon" class="btn btn-success shadow-sm">Get it on Google Play</div>
              <!-- <a href="#" class="btn btn-indigo shadow-sm hover:shadow-md hover:-translate-y-0.5 transition">Download on iOS</a> -->
              <!-- <NuxtLink to="/search/tv" class="btn btn-outline hover:-translate-y-0.5 transition">Try the web version now</NuxtLink> -->
            </div>
            <transition name="slide-up">
              <div v-if="comingSoon" class="coming-soon-overlay" @click="comingSoon = false">
                <span>Coming Soon</span>
              </div>
            </transition>
          </div>
        </div>
      </section>

      <!-- Testimonials -->
      <section class="section testimonials">
        <h3 class="section-title">What users say</h3>
        <div class="cards cards--3">
          <blockquote class="quote backdrop-blur">“Clean interface and timely reminders—I never miss an episode.”</blockquote>
          <blockquote class="quote backdrop-blur">“Powerful search and filters—find what I want in seconds.”</blockquote>
          <blockquote class="quote backdrop-blur">“Sharing lists with friends is easy—watching together is more fun.”</blockquote>
        </div>
      </section>

      <!-- FAQ -->
      <section class="section faq">
        <h3 class="section-title">FAQ</h3>
        <div class="faq-list">
          <details class="faq-item transition-colors hover:bg-white/10">
            <summary>Is it completely free?</summary>
            <p>Yes. LOMLOM offers its core features for free.</p>
          </details>
          <details class="faq-item transition-colors hover:bg-white/10">
            <summary>Which platforms are supported?</summary>
            <p>Currently supports iOS and Android, and provides a web experience.</p>
          </details>
          <details class="faq-item transition-colors hover:bg-white/10">
            <summary>How does data sync work?</summary>
            <p>After logging in, data syncs to the cloud; without login, you can still use it locally.</p>
          </details>
        </div>
      </section>

      <!-- Footer CTA -->
      <section class="section footer-cta">
        <div class="cta-box shadow-xl ring-1 ring-white/10">
          <h3>Ready to start your watch journey?</h3>
          <p>Free to use—explore most features without logging in.</p>
          <div class="actions center">
            <a href="#download" class="btn btn-contrast shadow-md hover:shadow-lg hover:-translate-y-0.5 transition">Download now</a>
          </div>
        </div>
        <footer class="footer"> 2025 LOMLOM. All rights reserved.</footer>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const comingSoon = ref(false)
const showComingSoon = () => {
  comingSoon.value = true
  // Auto-hide after 2 seconds
  window.setTimeout(() => { comingSoon.value = false }, 2000)
}
useHead({
    title: 'LOMLOM - App Download | Discover · Track · Share',
    meta: [
        { name: 'description', content: 'LOMLOM — Discover, track, and share movies & shows. Modern, fast, and privacy-friendly.' },
        { name: 'theme-color', content: '#0f172a' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'LOMLOM - App Download' },
        { property: 'og:description', content: 'Discover · Track · Share movies & shows with LOMLOM.' },
        { property: 'og:image', content: '/favicon.ico' },
        { property: 'og:url', content: 'https://example.com/dashboard' },
        { name: 'twitter:card', content: 'summary_large_image' }
    ],
    script: [
        {
            type: 'application/ld+json',
            innerHTML: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'SoftwareApplication',
                name: 'LOMLOM',
                operatingSystem: 'iOS, Android, Web',
                applicationCategory: 'EntertainmentApplication',
                offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
            })
        } as any
    ]
})
</script>

<style scoped lang="scss">
.download-page {
  --bg-top: #040918;
  --bg-mid: #040918;
  --bg-btm: #040918;
  --text: #ffffff;
  --muted: #ffffff;
  --border: rgba(255,255,255,0.16);
  --panel: rgba(255,255,255,0.08);
  --panel-weak: rgba(255,255,255,0.05);
  --indigo: #6366f1;
  --fuchsia: #d946ef;
  --emerald: #10b981;
}

.download-page {
  min-height: 100vh;
  color: var(--text);
  background: var(--bg-top);
  overflow-x: hidden;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
}

.section { padding: 64px 0; position: relative; }
.section + .section { padding-top: 72px; }
/* Section gradient divider */

/* Hero */
.hero { position: relative; overflow: visible; }
.hero-blobs { position: absolute; inset: 0; z-index: 0; overflow: visible; pointer-events: none; }
.hero-blob { position: absolute; filter: blur(60px); opacity: 0.28; border-radius: 9999px; transform-origin: center; animation: blobFloat 16s ease-in-out infinite; }
.hero-blob--indigo { left: 50%; top: -10%; width: 36rem; height: 36rem; transform: translateX(-50%); background: var(--indigo); }
.hero-blob--fuchsia { right: -10%; bottom: -10%; width: 28rem; height: 28rem; background: var(--fuchsia); opacity: 0.2; animation-duration: 20s; }

.hero-grid { position: relative; z-index: 1; display: grid; grid-template-columns: 1fr; gap: 40px; width: 100%; min-width: 0; }
@media (min-width: 768px) { .hero-grid { grid-template-columns: 1fr 1fr; gap: 48px; } }

.badge { display: inline-flex; align-items: center; gap: 8px; padding: 6px 10px; border-radius: 999px; border: 1px solid var(--border); background: var(--panel); font-size: 12px; color: var(--text); backdrop-filter: blur(6px); }
.dot { width: 8px; height: 8px; border-radius: 999px; background: var(--emerald); display: inline-block; }
.dot.small { width: 6px; height: 6px; }

.title { font-weight: 800; line-height: 1.15; font-size: 34px; margin: 10px 0 0; }
@media (min-width: 640px){ .title { font-size: 40px; } }
@media (min-width: 960px){ .title { font-size: 48px; } }
.title-gradient { background: linear-gradient(90deg, #8ea0ff, #f6a5ff); -webkit-background-clip: text; background-clip: text; color: transparent; margin-left: 8px; }

.subtitle { margin-top: 16px; max-width: 640px; color: var(--text); }

.actions { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 24px; }
.actions.center { justify-content: center; }
.actions.wrap { flex-wrap: wrap; }

.btn { display: inline-flex; align-items: center; justify-content: center; padding: 12px 20px; border-radius: 12px; font-size: 14px; font-weight: 700; text-decoration: none; border: 1px solid transparent; transition: transform .2s ease, box-shadow .2s ease, filter .2s ease; }
.btn-primary { background: linear-gradient(135deg, rgba(99,102,241,1), rgba(217,70,239,1)); color: #fff; box-shadow: 0 10px 24px rgba(99,102,241,0.25); }
.btn-primary:hover { filter: brightness(1.08); }
.btn-outline { background: var(--panel); color: var(--text); border-color: var(--border); }
.btn-outline:hover { background: rgba(255,255,255,0.08); }
.btn-success { background: var(--emerald); color: #081118; }
.btn-success:hover { filter: brightness(1.05); }
.btn-indigo { background: var(--indigo); color: white; }
.btn-indigo:hover { filter: brightness(1.05); }
.btn-contrast { background: #fff; color: #0f172a; }
.btn-contrast:hover { background: #eef2f7; }

.feature-bullets { display: flex; gap: 24px; margin-top: 18px; padding: 0; list-style: none; color: #ffffff; font-size: 12px; }

.hero-right { position: relative; max-width: 280px; width: 100%; margin: 0 auto; }
.hero-accent { position: absolute; z-index: 0; border-radius: 16px; filter: blur(36px); opacity: 0.25; }
.hero-accent--left { left: -16px; bottom: -16px; width: 96px; height: 96px; background: var(--indigo); }
.hero-accent--right { right: -16px; top: -16px; width: 96px; height: 96px; background: var(--fuchsia); }

/* Cards and sections */
.section-title { text-align: center; font-weight: 700; font-size: 26px; }
.section-subtitle { text-align: center; color: var(--text); max-width: 720px; margin: 12px auto 0; }

.cards { display: grid; grid-template-columns: 1fr; gap: 16px; margin-top: 28px; }
@media (min-width: 640px){ .cards { grid-template-columns: 1fr 1fr; } }
@media (min-width: 1024px){ .cards { grid-template-columns: 1fr 1fr 1fr; } }
.cards--3 { grid-template-columns: 1fr; }
@media (min-width: 768px){ .cards--3 { grid-template-columns: 1fr 1fr 1fr; } }

.card { position: relative; border-radius: 16px; border: 1px solid var(--border); background: var(--panel); padding: 24px; transition: background .2s ease, transform .2s ease, box-shadow .2s ease; overflow: hidden; }
.card:hover { background: rgba(255,255,255,0.09); transform: translateY(-3px); box-shadow: 0 16px 40px rgba(0,0,0,0.35); }
.card-title { font-size: 18px; font-weight: 600; }
.card-desc { margin-top: 8px; font-size: 14px; color: var(--text); }

.quote { border-radius: 16px; border: 1px solid var(--border); background: rgba(255,255,255,0.06); padding: 24px; font-size: 14px; color: #ffffff; backdrop-filter: blur(8px); box-shadow: 0 10px 30px rgba(0,0,0,0.25); }

/* Download */
.download-grid { display: flex; justify-content: center; align-items: center; }
@media (min-width: 768px){ .download-grid { grid-template-columns: 1fr 1fr; } }
.qr-items { display: flex; flex-wrap: wrap; gap: 32px; margin-top: 16px; justify-content: center; }
.qr-item { display: flex; flex-direction: column; align-items: center; }
.qr-image { width: 128px; height: 128px; border-radius: 8px; background: rgba(255,255,255,0.9); padding: 8px; object-fit: contain; }
.qr-caption { margin-top: 8px; color: #ffffff; }

/* FAQ */
.faq { max-width: 900px; margin: 0 auto; }
.faq-list { margin-top: 16px; display: grid; gap: 12px; }
.faq-item { border-radius: 12px; border: 1px solid var(--border); background: var(--panel); padding: 12px 16px; }
.faq-item summary { cursor: pointer; color: #ffffff; }
.faq-item p { margin-top: 8px; color: #ffffff; font-size: 14px; }

/* Footer CTA */
.cta-box { border-radius: 18px; border: 1px solid var(--border); background: linear-gradient(90deg, rgba(99,102,241,0.2), rgba(217,70,239,0.2), rgba(16,185,129,0.2)); padding: 24px; text-align: center; }
.footer { margin-top: 24px; text-align: center; color: #ffffff; font-size: 13px; }

/* Screenshot styles (retained, not Tailwind) */
.screenshot-shell { border-radius: 16px; padding: 12px; background: var(--panel); border: 1px solid var(--border); box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.06); backdrop-filter: blur(6px); }
.screenshot-container { position: relative; border-radius: 14px; overflow: hidden; background: #000; }
.screenshot-grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.06) 1px, transparent 1px); background-size: 24px 24px, 24px 24px; background-position: -1px -1px; opacity: 0.6; }
.screenshot-glow { position: absolute; inset: -20%; background: radial-gradient(60% 60% at 30% 30%, rgba(99, 102, 241, 0.35), transparent 60%), radial-gradient(50% 50% at 70% 70%, rgba(217, 70, 239, 0.28), transparent 60%), radial-gradient(40% 40% at 50% 50%, rgba(16, 185, 129, 0.22), transparent 60%); filter: blur(30px); animation: float 8s ease-in-out infinite alternate; }
.screenshot-content { inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; color: #ffffff; text-align: center; }
.screenshot-chip { width: 64px; height: 64px; border-radius: 50%; background: conic-gradient(from 180deg at 50% 50%, var(--indigo), var(--fuchsia), var(--emerald), var(--indigo)); opacity: 0.6; filter: blur(2px) saturate(1.1); animation: pulse-soft 2.4s ease-in-out infinite; }
.screenshot-caption { font-size: 12px; line-height: 1.6; padding: 4px 10px; border-radius: 999px; background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.1); backdrop-filter: blur(4px); }
.screenshot-shell:hover { transform: translateY(-2px); transition: transform 300ms ease, box-shadow 300ms ease; box-shadow: 0 14px 36px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.08); }
.screenshot-content {
}

@keyframes float { 0% { transform: translate3d(0, 0, 0) scale(1); } 100% { transform: translate3d(6px, -6px, 0) scale(1.02); } }
@keyframes pulse-soft { 0%, 100% { opacity: 0.55; filter: blur(2px); } 50% { opacity: 0.85; filter: blur(1.5px); } }
@keyframes blobFloat {
  0% { transform: translate(0,0) scale(1) rotate(0deg); }
  50% { transform: translate(12px,-10px) scale(1.05) rotate(8deg); }
  100% { transform: translate(-6px,6px) scale(1) rotate(-4deg); }
}

/* Slide-up transition for Coming Soon overlay */
.slide-up-enter-active, .slide-up-leave-active { transition: transform .25s ease, opacity .25s ease; }
.slide-up-enter-from, .slide-up-leave-to { transform: translateY(12px); opacity: 0; }

/* Floating overlay styling */
.coming-soon-overlay {
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 16px;
  z-index: 10;
  padding: 12px 16px;
  border-radius: 12px;
  text-align: center;
  color: #ffffff;
  background: rgba(0,0,0,0.65);
  border: 1px solid var(--border);
  box-shadow: 0 14px 36px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08);
  backdrop-filter: blur(6px);
}
</style>