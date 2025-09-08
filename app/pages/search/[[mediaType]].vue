<template>
    <div class="search-page">
        <div class="search-page-header">
            <div class="search-page-header-search-bar">
                <div class="search-page-header-search-bar-icon">
                    <icon-search size="24" />
                </div>
                <input type="text" placeholder="Search" />
            </div>
            <div class="search-page-header-search-bar-switch-button">
                <div @click="handleJumpSearch('all')" :class="{ 'search-page-header-search-bar-switch-button-item-active': mediaType === 'all' }" class="search-page-header-search-bar-switch-button-item">
                    {{ mediaTypeText['all'] }}
                </div>
                <div @click="handleJumpSearch('shows')" :class="{ 'search-page-header-search-bar-switch-button-item-active': mediaType === 'shows' }" class="search-page-header-search-bar-switch-button-item">
                    {{ mediaTypeText['shows'] }}
                </div>
                <div @click="handleJumpSearch('movies')" :class="{ 'search-page-header-search-bar-switch-button-item-active': mediaType === 'movies' }" class="search-page-header-search-bar-switch-button-item">
                    {{ mediaTypeText['movies'] }}
                </div>
                <div @click="handleJumpSearch('people')" :class="{ 'search-page-header-search-bar-switch-button-item-active': mediaType === 'people' }" class="search-page-header-search-bar-switch-button-item">
                    {{ mediaTypeText['people'] }}
                </div>
            </div>
        </div>
        <div class="search-page-content">
            
        </div>
    </div>
</template>

<script setup lang="ts">
const route = useRoute()

const mediaType = computed(() => {
    return route.params.mediaType
})

const mediaTypeText = {
    'all': 'MEDIA',
    'shows': 'SHOWS',
    'movies': 'MOVIES',
    'people': 'PEOPLE'
}

const handleJumpSearch = (mediaType: string) => {
    JumpManager.JumpSearch(mediaType)
}
</script>

<style scoped lang="scss">
.search-page {
    min-height: calc(100vh);
}
.search-page-header {
    height: 72px;
    width: 60vw;
    margin: 0 20vw;
    display: flex;
    flex-direction: column;
    margin-top: 160px;
    
    .search-page-header-search-bar {
        width: 60%;
        margin: 0 auto;
        height: 72px;
        position: relative;
        input {
            width: 100%;
            border-radius: 60px;
            background: white;;
            height: 46px;
            border: none;
            outline: none;
            padding: 0 24px;
            padding-left: 48px;
        }
    }
    .search-page-header-search-bar-icon {
        position: absolute;
        left: 12px;
        top: calc(50% - 24px);
        color: gray;
    }
    .search-page-header-search-bar-switch-button {
        display: inline-flex;
        background: white;
        border-radius: 60px;
        width: auto;
        margin: 0 auto;
        padding: 6px;
        .search-page-header-search-bar-switch-button-item {
            padding: 6px;
            cursor: pointer;
            border-radius: 60px;
            background: white;
            font-size: 12px;
        }
        .search-page-header-search-bar-switch-button-item-active {
            background: red;;
            color: white;
            transition: all 0.2s ease-in-out;
        }
    }
}
</style>

