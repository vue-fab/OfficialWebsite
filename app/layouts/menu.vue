<script setup lang="ts">

</script>

<template>
    <div>
        <v-header position="sticky" />
        <div class="flex flex-row">
            <div style="width: 300px;flex: none">
                <v-menu />
            </div>
            <div style="flex: 1">
                <slot />
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
</style>

