<template>
    <div class="v-media-watch-card">
        <div class="v-media-watch-card-content">
            <div class="v-media-watch-card-content-media-info">
                <div class="v-media-watch-card-content-statistics">7,234 Watched</div>
                <div class="v-media-watch-card-content-media-info-title">
                    <div class="v-media-watch-card-content-media-info-title-name">Alien: Earth </div>
                    <div class="v-media-watch-card-content-media-info-title-subtitle">Season 1</div>
                </div>
            </div>
            <slot></slot>
        </div>
        <div class="v-media-watch-card-footer">
            <div class="flex flex-row">
                <a-tooltip mini position="bottom" v-for="item in actionBar" :content="item.desc">
                    <div :class="item.className" :key="item.name" class="v-media-watch-card-button">
                        <component :is="item.icon" :size="24" />
                    </div>
                </a-tooltip>
            </div>
            <a-tooltip mini content="Rate this" position="bottom">
            <div class="flex flex-row items-center pr-2 cursor-pointer">
                    <div style="color: #912f2a;margin-right: 4px;display: flex;align-items: center;">
                        <icon-heart-fill size="24" />
                    </div>
                    <div style="color: white;line-height: 36px;font-weight: bold;font-size: 16px">
                        72%
                    </div>
                </div>
            </a-tooltip>
        </div>
    </div>
</template>

<script setup lang="ts">
import { IconCheck, IconBookmark, IconList, IconStarFill, IconPlayArrowFill } from '@arco-design/web-vue/es/icon'

const actionBar = [
    {
        icon: IconCheck,
        desc: 'Add to watched history',
        className: 'IconCheck-media-watch-card',
    },
    {
        icon: IconBookmark,
        desc: 'Add to library',
        className: 'IconBookmark-media-watch-card',
    },
    {
        icon: IconList,
        desc: 'Add to watchlist',
        className: 'IconList-media-watch-card',
    },
    {
        icon: IconStarFill,
        desc: 'Add to favorites',
        className: 'IconStarFill-media-watch-card',
    },
    {
        icon: IconPlayArrowFill,
        desc: 'Watch now',
        className: 'IconPlayArrowFill-media-watch-card',
    },
]
</script>

<style scoped lang="scss">
.v-media-watch-card {
    width: 100%;
    height: 100%;
    display: flex;
    border-radius: 6px;
    overflow: hidden;
    flex-direction: column;

    .v-media-watch-card-footer {
        height: 40px;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        width: 100%;
        background-color: #1d1d1d;

        .v-media-watch-card-button {
            height: 40px;
            width: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s ease-in-out;
        }

        .v-media-watch-card-button:hover {
            color: white;
        }
    }
}

.v-media-watch-card-content {
    position: relative;
}

.v-media-watch-card-content-statistics {
    background: #9f42c6;
    display: inline-block;
    color: white;
    padding: 2px 4px;
    border-radius: 3px;
    font-size: 10px;
}
.v-media-watch-card-content-media-info {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 12px;
    width: 100%;
}
.v-media-watch-card-content-media-info-title {
    font-size: 16px;
    color: white;
    display: flex;
    flex-direction: row;
    align-items: center;
    .v-media-watch-card-content-media-info-title-name {
        font-weight: bold;
    }
    .v-media-watch-card-content-media-info-title-subtitle {
        font-size: 12px;
        margin-left: 6px;
        margin-top: 3px;
        color: #efefef;
    }
}
.IconCheck-media-watch-card {
    color: #9f42c6;
}

.IconBookmark-media-watch-card {
    color: #4a9e86;
}

.IconList-media-watch-card {
    color: #3880c8;
}

.IconStarFill-media-watch-card {
    color: #ed6a2e;
}

.IconPlayArrowFill-media-watch-card {
    color: #aaaaaa;
}

.IconCheck-media-watch-card:hover {
    background-color: #9f42c6;
}

.IconBookmark-media-watch-card:hover {
    background-color: #4a9e86;
}

.IconList-media-watch-card:hover {
    background-color: #3880c8;
}

.IconStarFill-media-watch-card:hover {
    background-color: #ed6a2e;
}

.IconPlayArrowFill-media-watch-card:hover {
    background-color: #aaaaaa;
}
</style>