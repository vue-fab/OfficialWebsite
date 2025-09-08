<template>
    <div style="position: relative">
        <div class="detail-page-banner">
            <div class="detail-page-banner-image">
                <img
                    src="https://media.themoviedb.org/t/p/w1920_and_h800_multi_faces/eU7IfdWq8KQy0oNd4kKXS0QUR08.jpg" />
                <div class="detail-page-banner-image-content-info">
                    <div class="detail-page-banner-image-content-info-title">
                        <div class="detail-page-banner-image-content-info-title-tag">TV-MA</div>
                        <div class="detail-page-banner-image-content-info-title-name">Alien: Earth </div>
                        <div class="detail-page-banner-image-content-info-title-subtitle">Season 1</div>
                    </div>
                </div>
                <div class="detail-page-banner-image-overlay">
                    <div class="detail-page-banner-image-overlay-content">
                        <div class="detail-page-banner-image-overlay-item" v-for="item in 5">
                            <div class="detail-page-banner-image-overlay-item-left">
                                <icon-heart-fill size="36" />
                            </div>
                            <div class="detail-page-banner-image-overlay-item-right">
                                <div class="detail-page-banner-image-overlay-item-right-title">84%</div>
                                <div class="detail-page-banner-image-overlay-item-right-subtitle">84%</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="detail-page-content">
            <div class="detail-page-content-main">
                    <div class="detail-page-content-main-slider">
                        <div class="detail-page-content-main-slider-cover"></div>
                    </div>
                    <div class="detail-page-content-main-info">
                        <div class="detail-page-content-main-info-content">
                            <div class="detail-page-content-main-info-tag-info">
                                <div v-for="(value, key) in tags" class="detail-page-content-main-info-tag-info-item">
                                    <div class="detail-page-content-main-info-tag-info-item-key">{{ key.toUpperCase() }}
                                    </div>
                                    <div class="detail-page-content-main-info-tag-info-item-value">
                                        <template v-if="Array.isArray(value)">
                                            {{ value.join(',') }}
                                        </template>
                                        <template v-else>
                                            {{ value }}
                                        </template>
                                    </div>
                                </div>
                            </div>
                            <div class="detail-page-content-main-info-description">In a bet to prove whether ghosts or
                                aliens exist, two high
                                schoolers face terrifying paranormal threats, gain superpowers and maybe even fall in
                                love?!
                            </div>
                            <div class="detail-page-content-main-info-description">In a bet to prove whether ghosts or
                                aliens exist, two high
                                schoolers face terrifying paranormal threats, gain superpowers and maybe even fall in
                                love?!
                            </div>
                            <div class="detail-page-content-main-info-description">In a bet to prove whether ghosts or
                                aliens exist, two high
                                schoolers face terrifying paranormal threats, gain superpowers and maybe even fall in
                                love?!
                            </div>
                        </div>
                        <div class="detail-page-content-main-info-action">
                            <div class="detail-page-content-main-info-action-item-button"
                                v-for="(item, idx) in actionButton" :class="computedActionButtonStyle(idx)">
                                <div class="detail-page-content-main-info-action-item-button-icon">
                                    <component size="26" :is="item.icon" />
                                </div>
                                <div class="detail-page-content-main-info-action-item-button-text">
                                    {{ item.text }}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="detail-page-content-main" style="padding-left: 412px">
                    <div style="width: 100%;background: red;height: 600px"></div>
                </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { IconBook, IconCheck, IconList, IconStar } from '@arco-design/web-vue/es/icon';

const tags = {
    "airs": "Thursdays at 3:30 PM on MBC South Japan Broadcasting",
    "premiered": "October 3, 2024",
    "runtime_per_episode": "24m",
    "total_runtime": "8h 24m",
    "total_episodes": 21,
    "country": "Japan",
    "languages": ["Japanese"],
    "studios": [
        "Science SARU",
        "5 more"
    ],
    "genres": [
        "Anime",
        "Action",
        "Comedy",
        "Fantasy"
    ],
    "original_title": "ダンダダン"
}

const actionButton = [
    {
        icon: IconCheck,
        text: 'ADD TO HISTORY'
    },
    {
        icon: IconBook,
        text: 'ADD TO LIBRARY'
    },
    {
        icon: IconList,
        text: 'ADD TO WATCHLIST'
    },
    {
        icon: IconStar,
        text: 'ADD TO FAVORITES'
    },
]

const handleJumpPeople = (item: any) => {
    JumpManager.JumpPeople(item)
}

const computedActionButtonStyle = (idx: number) => {
    return {
        'detail-page-content-main-info-action-item-button-1': idx === 0,
        'detail-page-content-main-info-action-item-button-2': idx === 1,
        'detail-page-content-main-info-action-item-button-3': idx === 2,
        'detail-page-content-main-info-action-item-button-4': idx === 3,
    }
}

</script>

<style lang="scss" scoped>
@use "../time/info/detail.scss";

</style>