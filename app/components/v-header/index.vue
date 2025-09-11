<template>
  <header class="top-0 w-full z-50 v-header-bg border-b" :class="`v-header-bg-` + position">
    <div class="mx-auto max-w-7xl px-6 flex flex-row justify-between">
      <div style="color: white">
        <div class="v-header-logo"></div>
      </div>
      <!-- 右侧导航 -->
      <nav class="flex space-x-6">
        <!-- <div class="v-header-search" @click="handleJumpSearch('all')">
          <div class="v-header-search-icon">
            <icon-search size="16" />
          </div>
          <input class="v-header-search-input" type="text" placeholder="Search" />
        </div> -->
        <div v-for="item in navLinks" :key="item.name">
          <div :href="item.href" @click="handleJump(item.href)" :class="{ 'nav-text-active': checkIsActive(item) }"
            class="nav-text cursor-pointer text-gray-700 font-bold transition-colors duration-200">
            {{ item.name }}
          </div>
        </div>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
const route = useRoute()
const { position } = defineProps<{ position?: 'fixed' | 'sticky' }>()

const headerClass = computed(() => {
  return [`${position === 'fixed' ? 'fixed' : 'sticky'} top-0 w-full z-50 v-header-bg border-b`]
})

const navLinks = [
  { name: 'Dashboard', key: 'dashboard', href: '/dashboard' },
  // { name: 'Show', key: 'dashboard', href: '/time/shows/trending' },
  // { name: 'Movie', key: 'dashboard', href: '/time/movies/trending' },
  // { name: 'Person', key: 'dashboard', href: '/time/persons/trending' },
  { name: 'Privacy Policy', key: 'privacy', href: '/privacy' },
  { name: 'Deactivate account', key: 'DeactivateAccount', href: '/deactivate-account' },
]

const checkIsActive = (item: any) => {
  if (route.name === 'privacy') {
    if (item.name == 'Privacy Policy') {
      return true;
    }
  }
  if (route.name === 'dashboard') {
    if (item.name == 'Dashboard') {
      return true;
    }
  }
  if (route.name === 'time-mediaType-type') {
    if (route.params.mediaType === 'shows') {
      if (item.name == 'Show') {
        return true
      }
    }
    if (route.params.mediaType === 'movies') {
      if (item.name == 'Movie') {
        return true
      }
    }
  }
  if (route.name === 'deactivate-account') {
    if (item.name == 'Deactivate account') {
      return true
    }
  }
  return
}

const handleJump = (href: string) => {
    navigateTo(href)
}

const handleJumpSearch = (mediaType: string = 'all') => {
    navigateTo('/search/' + mediaType)
}
</script>

<style scoped lang="scss">
:root {
  /* 深色背景，用 oklch 定义 */
  --ui-bg: oklch(100% 0.042 264.695);

  /* 绿色变量 */
  --color-green-400: var(#00dc82, oklch(79.2% 0.209 151.711));

  /* 暗色边框 */
  --color-slate-800: oklch(27.9% 0.041 260.031);
}

.v-header-logo {
  height: 24px;
}

.v-header-bg {
  background-color: rgba(4, 9, 24, 0.8);
  backdrop-filter: blur(8px);
  height: 72px;
  border-bottom: 1px solid var(--color-slate-800);
  line-height: 72px;
  padding: 0 24px;
}

.v-header-bg-sticky {
  position: sticky;
}

.v-header-bg-fixed {
  position: fixed;
}

.nav-text {
  color: var(--color-slate-400, oklch(70.4% 0.04 256.788));
  margin-left: 24px;
}

.nav-text-active {
  background: linear-gradient(90deg, #8ea0ff, #f6a5ff);
  background-clip: text;
  color: transparent;
}


.nav-text:hover {
  // color: var(--color-green-400);
  color: white;
}
.v-header-search {
  position: relative;
  .v-header-search-icon {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: gray;
  }
  .v-header-search-input {
    outline: none;
    cursor: pointer;
    background-color: transparent;
    color: white;
    font-size: 16px;
    padding: 6px 12px;
    padding-left: 36px;
    border: 1px solid gray;
    border-radius: 60px;
  }
}
</style>
