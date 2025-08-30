<template>
    <div class="v-menu">
        <div class="v-menu-title">Shows</div>
        <div class="v-menu-menu-list">
            <div class="v-menu-menu-list-item">All</div>
            <div class="v-menu-menu-list-item">Action</div>
            <div class="v-menu-menu-list-item">Comedy</div>
            <div class="v-menu-menu-list-item">Drama</div>
            <div class="v-menu-menu-list-item">Horror</div>
            <div class="v-menu-menu-list-item">Romance</div>
            <div class="v-menu-menu-list-item">Sci-Fi</div>
            <div class="v-menu-menu-list-item">Thriller</div>
        </div>
    </div>
</template>

<script setup lang="ts">

</script>

<style scoped lang="scss">
.v-menu {
    width: 100%;
    position: sticky;
    top: 72px;
    height: calc(100vh - 72px);
}

.v-menu-title {
    font-size: 24px;
    font-weight: bold;
    color: white;
    padding: 24px;
}

.v-menu-menu-list {
    padding: 0 24px;
    display: flex;
    flex-direction: column;
}

.v-menu-menu-list-item {
    font-size: 16px;
    color: white;
    padding: 8px 0;
    cursor: pointer;
}
</style>