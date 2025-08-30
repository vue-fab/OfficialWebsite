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
                <div style="padding-left: 214px">
                    <div style="font-size: 24px;">People You Follow</div>
                </div>
                <div style="padding-left: 214px">
                    <div style="font-size: 24px;">People You Follow</div>
                </div>
                <div style="padding-left: 214px">
                    <div style="font-size: 24px;">People You Follow</div>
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
.detail-page-banner {
    height: 526px;
    background-color: red;
    width: 100vw;
}

.detail-page-banner-image {
    height: 100%;
    width: 100%;
    overflow: hidden;
    position: relative;
    object-fit: cover;
    overflow: hidden;

    img {
        width: 100%;
    }

    .detail-page-banner-image-content-info {
        position: absolute;
        bottom: 70px;
        width: 72vw;
        display: flex;
        padding-left: 212px;
        margin-left: 14vw;
        flex-direction: row;
        align-items: center;

        .detail-page-banner-image-content-info-title {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: center;
        }

        .detail-page-banner-image-content-info-title-name {
            color: white;
            font-size: 24px;
            font-weight: bold;
        }

        .detail-page-banner-image-content-info-title-subtitle {
            color: #999999;
            font-weight: bold;
            font-size: 12px;
        }

        .detail-page-banner-image-content-info-title-tag {
            color: white;
            border: 1px solid white;
            padding: 0px 4px;
            border-radius: 3px;
            font-weight: bold;
            font-size: 12px;
        }
    }

    .detail-page-banner-image-overlay {
        position: absolute;
        bottom: 0;
        width: 100%;
        height: 60px;
        display: flex;
        flex-direction: row;
        align-items: center;
        background-color: rgba(0, 0, 0, 0.8);
    }

    .detail-page-banner-image-overlay-content {
        width: 72vw;
        height: 60px;
        display: flex;
        justify-content: flex-start;
        margin: 0 auto;
        padding-left: 212px;
        align-items: center;
    }
}

.detail-page-content {
    position: absolute;
    width: 72vw;
    margin: 0 auto;
    left: 14vw;
    z-index: 7;
}

.detail-page-content-main {
    display: flex;
}
.content-bottom-info {
    padding: 12px;
    padding-left: 212px;
    .content-bottom-info-title {
        font-size: 24px;
    }
}

.detail-page-content-main-slider {
    width: 200px;
    flex: none;
    position: sticky;
    top: 300px;
    transform: translateY(-200px);
    background: red;
    height: 300px;

    .detail-page-content-main-slider-cover {
        height: 100%;
        width: 100%;
        border: 2px solid white;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);

    }
}

.detail-page-content-main-info {
    padding: 12px;
    display: flex;
    flex-direction: row;
}

.detail-page-content-main-info-content {
    flex: 1;
}

.detail-page-content-main-info-action {
    width: 260px;
    flex: none;
    display: flex;
    flex-direction: column;

    .detail-page-content-main-info-action-item-button {
        height: 65px;
        width: 100%;
        margin-bottom: 12px;
        display: flex;
        cursor: pointer;
    }

    .detail-page-content-main-info-action-item-button-text {
        line-height: 65px;
        font-weight: bold;
    }

    .detail-page-content-main-info-action-item-button-icon {
        height: 65px;
        width: 55px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
}

.detail-page-content-main-info-action-item-button {
    transition: all 0.3s ease-in-out;
}

.detail-page-banner-image-overlay-item {
    display: flex;
    flex-direction: row;
    align-items: center;

    .detail-page-banner-image-overlay-item-left {
        height: 50px;
        width: 40px;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        color: #a81918;
    }

    .detail-page-banner-image-overlay-item-right {
        height: 30px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        margin-right: 12px;
    }

    .detail-page-banner-image-overlay-item-right-title {
        font-size: 16px;
        font-weight: bold;
        color: white;
    }

    .detail-page-banner-image-overlay-item-right-subtitle {
        font-size: 8px;
        color: #999999;
    }
}

.detail-page-content-main-info-action-item-button-1 {
    color: #9f42c6;
    border: 1px solid #9f42c6;
}

.detail-page-content-main-info-action-item-button-1:hover {
    background-color: #9f42c6;
    color: white;
    border: 1px solid #9f42c6;
}

.detail-page-content-main-info-action-item-button-2 {
    color: #4a9e86;
    border: 1px solid #4a9e86;
}

.detail-page-content-main-info-action-item-button-2:hover {
    background-color: #4a9e86;
    color: white;
    border: 1px solid #4a9e86;
}

.detail-page-content-main-info-action-item-button-3 {
    color: #ed6a2e;
    border: 1px solid #ed6a2e;
}

.detail-page-content-main-info-action-item-button-3:hover {
    background-color: #ed6a2e;
    color: white;
    border: 1px solid #ed6a2e;
}

.detail-page-content-main-info-action-item-button-4 {
    color: #a81918;
    border: 1px solid #a81918;
}

.detail-page-content-main-info-action-item-button-4:hover {
    background-color: #a81918;
    color: white;
    border: 1px solid #a81918;
}

.detail-page-content-main-info-tag-info {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    flex-wrap: wrap;

    .detail-page-content-main-info-tag-info-item {
        font-size: 14px;
        display: flex;
        flex-direction: row;
        margin-right: 12px;
        margin-bottom: 6px;

        .detail-page-content-main-info-tag-info-item-key {
            font-weight: bold;
            color: #999;
            margin-right: 10px;
        }
    }
}

.detail-page-content-main-info-description {
    font-size: 14px;
    margin-top: 18px;
}
</style>