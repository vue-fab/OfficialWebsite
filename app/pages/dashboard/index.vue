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
            <div class="badge shadow-sm"><span class="dot"></span>新版本 v1.0 · 现在可下载</div>
            <h1 class="title tracking-tight">LOMLOM <span class="title-gradient inline-block">你的观影管家</span></h1>
            <p class="subtitle">Discover · Track · Share movies & shows. 一站式发现、追踪与分享，让每一分观影时光都有价值。</p>
            <div class="actions">
              <a href="#download" class="btn btn-primary shadow-md hover:shadow-lg hover:-translate-y-0.5 transition">立即下载</a>
              <NuxtLink to="/search/tv" class="btn btn-outline hover:-translate-y-0.5 transition">先去逛逛</NuxtLink>
            </div>
            <ul class="feature-bullets">
              <li><span class="dot small"></span> 无广告</li>
              <li><span class="dot small"></span> 免费使用</li>
              <li><span class="dot small"></span> 响应式设计</li>
            </ul>
          </div>

          <div class="hero-right">
            <div class="screenshot-shell shadow-2xl">
              <div class="screenshot-container">
                <div class="screenshot-grid"></div>
                <div class="screenshot-glow"></div>
                <div class="screenshot-content">
                  <div class="screenshot-chip"></div>
                  <p class="screenshot-caption">App 预览占位（可替换为真实截图）</p>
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
        <h2 class="section-title">核心特性</h2>
        <p class="section-subtitle">让内容发现与时间管理合二为一。</p>
        <div class="cards">
          <div class="card transition-shadow hover:shadow-lg">
            <h3 class="card-title">智能日程</h3>
            <p class="card-desc">自动同步热播时间，不错过任何一集。</p>
          </div>
          <div class="card transition-shadow hover:shadow-lg">
            <h3 class="card-title">精准搜索</h3>
            <p class="card-desc">按类型、年份、评分等维度快速定位内容。</p>
          </div>
          <div class="card transition-shadow hover:shadow-lg">
            <h3 class="card-title">个性化推荐</h3>
            <p class="card-desc">根据你的观看记录与偏好，推荐更懂你的内容。</p>
          </div>
          <div class="card transition-shadow hover:shadow-lg">
            <h3 class="card-title">多维度排序</h3>
            <p class="card-desc">按热度、评分、最新更新等多种方式查看。</p>
          </div>
          <div class="card transition-shadow hover:shadow-lg">
            <h3 class="card-title">跨端体验</h3>
            <p class="card-desc">桌面与移动端一致体验，数据云端同步。</p>
          </div>
          <div class="card transition-shadow hover:shadow-lg">
            <h3 class="card-title">隐私保护</h3>
            <p class="card-desc">最小化数据收集，支持本地优先。</p>
          </div>
        </div>
      </section>

      <!-- Download -->
      <section id="download" class="section download">
        <div class="download-grid">
          <div class="card qr transition-shadow hover:shadow-lg">
            <h3 class="card-title">扫码下载</h3>
            <p class="card-desc">用手机扫描二维码，快速安装应用。</p>
            <div class="qr-items">
              <div class="qr-item">
                <!-- <img src="/qr-android.png" alt="Android QR" class="qr-image" /> -->
                <p class="qr-caption">Android 下载</p>
              </div>
              <div class="qr-item">
                <!-- <img src="/qr-ios.png" alt="iOS QR" class="qr-image" /> -->
                <p class="qr-caption">iOS 下载</p>
              </div>
            </div>
          </div>

          <div class="card direct transition-shadow hover:shadow-lg">
            <div>
              <h3 class="card-title">直接下载</h3>
              <p class="card-desc">如果你在桌面浏览器，使用下面的按钮发送到手机或直接下载。</p>
            </div>
            <div class="actions wrap">
              <a href="#" class="btn btn-success shadow-sm hover:shadow-md hover:-translate-y-0.5 transition">Get it on Android</a>
              <a href="#" class="btn btn-indigo shadow-sm hover:shadow-md hover:-translate-y-0.5 transition">Download on iOS</a>
              <NuxtLink to="/search/tv" class="btn btn-outline hover:-translate-y-0.5 transition">立即体验网页版</NuxtLink>
            </div>
          </div>
        </div>
      </section>

      <!-- Testimonials -->
      <section class="section testimonials">
        <h3 class="section-title">用户怎么说</h3>
        <div class="cards cards--3">
          <blockquote class="quote backdrop-blur">“界面很干净，追番提醒很准，再也不怕错过。”</blockquote>
          <blockquote class="quote backdrop-blur">“搜索和过滤很强大，几秒就能找到想看的片子。”</blockquote>
          <blockquote class="quote backdrop-blur">“与朋友分享清单很方便，一起看更有乐趣。”</blockquote>
        </div>
      </section>

      <!-- FAQ -->
      <section class="section faq">
        <h3 class="section-title">常见问题</h3>
        <div class="faq-list">
          <details class="faq-item transition-colors hover:bg-white/10">
            <summary>是否完全免费？</summary>
            <p>是的，LOMLOM 提供核心功能的免费使用。</p>
          </details>
          <details class="faq-item transition-colors hover:bg-white/10">
            <summary>支持哪些平台？</summary>
            <p>目前支持 iOS、Android，并提供网页端体验。</p>
          </details>
          <details class="faq-item transition-colors hover:bg-white/10">
            <summary>数据如何同步？</summary>
            <p>登录后数据云端同步，未登录也可本地使用。</p>
          </details>
        </div>
      </section>

      <!-- Footer CTA -->
      <section class="section footer-cta">
        <div class="cta-box shadow-xl ring-1 ring-white/10">
          <h3>准备好开启你的观影之旅了吗？</h3>
          <p>免费使用，无需登录即可探索大部分功能。</p>
          <div class="actions center">
            <a href="#download" class="btn btn-contrast shadow-md hover:shadow-lg hover:-translate-y-0.5 transition">立即下载</a>
          </div>
        </div>
        <footer class="footer"> 2025 LOMLOM. All rights reserved.</footer>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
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
.section + .section::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, rgba(99,102,241,0) 0%, rgba(99,102,241,0.35) 20%, rgba(217,70,239,0.35) 50%, rgba(16,185,129,0.35) 80%, rgba(16,185,129,0) 100%);
  opacity: .8;
}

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

.hero-right { position: relative; max-width: 420px; width: 100%; margin: 0 auto; }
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
.card::before { content: ""; position: absolute; inset: -1px; border-radius: 18px; padding: 1px; background: linear-gradient(135deg, rgba(99,102,241,0.6), rgba(217,70,239,0.6), rgba(16,185,129,0.6)); mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; }
.card:hover { background: rgba(255,255,255,0.09); transform: translateY(-3px); box-shadow: 0 16px 40px rgba(0,0,0,0.35); }
.card-title { font-size: 18px; font-weight: 600; }
.card-desc { margin-top: 8px; font-size: 14px; color: var(--text); }

.quote { border-radius: 16px; border: 1px solid var(--border); background: rgba(255,255,255,0.06); padding: 24px; font-size: 14px; color: #ffffff; backdrop-filter: blur(8px); box-shadow: 0 10px 30px rgba(0,0,0,0.25); }

/* Download */
.download-grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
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
.screenshot-container { position: relative; border-radius: 14px; overflow: hidden; background: #000; aspect-ratio: 9 / 16; }
.screenshot-grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.06) 1px, transparent 1px); background-size: 24px 24px, 24px 24px; background-position: -1px -1px; opacity: 0.6; }
.screenshot-glow { position: absolute; inset: -20%; background: radial-gradient(60% 60% at 30% 30%, rgba(99, 102, 241, 0.35), transparent 60%), radial-gradient(50% 50% at 70% 70%, rgba(217, 70, 239, 0.28), transparent 60%), radial-gradient(40% 40% at 50% 50%, rgba(16, 185, 129, 0.22), transparent 60%); filter: blur(30px); animation: float 8s ease-in-out infinite alternate; }
.screenshot-content { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; color: #ffffff; text-align: center; }
.screenshot-chip { width: 64px; height: 64px; border-radius: 50%; background: conic-gradient(from 180deg at 50% 50%, var(--indigo), var(--fuchsia), var(--emerald), var(--indigo)); opacity: 0.6; filter: blur(2px) saturate(1.1); animation: pulse-soft 2.4s ease-in-out infinite; }
.screenshot-caption { font-size: 12px; line-height: 1.6; padding: 4px 10px; border-radius: 999px; background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.1); backdrop-filter: blur(4px); }
.screenshot-shell:hover { transform: translateY(-2px); transition: transform 300ms ease, box-shadow 300ms ease; box-shadow: 0 14px 36px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.08); }

@keyframes float { 0% { transform: translate3d(0, 0, 0) scale(1); } 100% { transform: translate3d(6px, -6px, 0) scale(1.02); } }
@keyframes pulse-soft { 0%, 100% { opacity: 0.55; filter: blur(2px); } 50% { opacity: 0.85; filter: blur(1.5px); } }
@keyframes blobFloat {
  0% { transform: translate(0,0) scale(1) rotate(0deg); }
  50% { transform: translate(12px,-10px) scale(1.05) rotate(8deg); }
  100% { transform: translate(-6px,6px) scale(1) rotate(-4deg); }
}
</style>