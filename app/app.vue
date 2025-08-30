<template>
  <div class="body-main-color">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
import '../assets/css/tailwind.css'
import '../assets/css/reset.css'
import '@arco-design/web-vue/dist/arco.css'
</script>

<style scoped lang="scss">
.body-main-color {
    background-color: #040918;
}
</style>
