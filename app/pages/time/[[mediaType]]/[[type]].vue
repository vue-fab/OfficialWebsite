<template>
  <!-- 单个 grid：用 -m-2 + 子项 p-2 模拟统一间距，避免 span 吃到内部 gap -->
  <div class="grid grid-cols-3 -m-2">
    <!-- 第一行 两个大图：2:1 -->
    <div class="col-span-2 p-2">
      <v-media-watch-card @click="handleJumpInfo(1)">
        <div class="bg-blue-500 h-96 w-full">第一张大图</div>
      </v-media-watch-card>
    </div>
    <div class="col-span-1 p-2">
      <v-media-watch-card @click="handleJumpInfo(1)">
        <div class="bg-green-500 h-96 w-full">第二张大图</div>
      </v-media-watch-card>
    </div>

    <!-- 第二行及以后 三列小图（每个占 1 列） -->
    <div class="p-2">
      <v-media-watch-card @click="handleJumpInfo(1)">
        <div class="bg-red-500 h-48 w-full">小图 1</div>
      </v-media-watch-card>
    </div>
    <div class="p-2">
      <v-media-watch-card @click="handleJumpInfo(1)">
        <div class="bg-yellow-500 h-48 w-full">小图 2</div>
      </v-media-watch-card>
    </div>
    <div class="p-2">
      <v-media-watch-card @click="handleJumpInfo(1)">
        <div class="bg-purple-500 h-48 w-full">小图 3</div>
      </v-media-watch-card>
    </div>
    <div class="p-2">
      <v-media-watch-card @click="handleJumpInfo(1)">
        <div class="bg-pink-500 h-48 w-full">小图 4</div>
      </v-media-watch-card>
    </div>
    <div class="p-2">
      <v-media-watch-card @click="handleJumpInfo(1)">
        <div class="bg-indigo-500 h-48 w-full">小图 5</div>
      </v-media-watch-card>
    </div>
    <div class="p-2">
      <v-media-watch-card @click="handleJumpInfo(1)">
        <div class="bg-gray-500 h-48 w-full">小图 6</div>
      </v-media-watch-card>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
    layout: 'menu'
})

const handleJumpInfo = (id: number) => {
    JumpManager.JumpMediaDetail(id)
}
</script>

<style scoped lang="scss">
.body-main-color {
  background: white !important;
}
</style>
  