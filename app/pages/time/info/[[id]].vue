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
            <div style="padding-left: 214px;">
                <div style="font-size: 24px;margin-bottom: 12px;display: flex;align-items: flex-end;">
                    <div>Social</div>
                    <div class="see-all-comments-text">查看全部评论</div>
                </div>
            </div>
            <div class="detail-page-comments">
                <div class="detail-page-comments-item">
                    <div class="detail-page-comments-item-user-info">
                        <div class="detail-page-comments-item-user-info-cover">
                            DA
                        </div>
                        <div class="detail-page-comments-item-user-info-info">
                            <div class="detail-page-comments-item-user-info-info-title">大卫·科伦斯韦特 的评价</div>
                            <div class="detail-page-comments-item-user-info-info-subtitle">Dreammak 写于 2025 年 08 月 09 日
                            </div>
                        </div>
                    </div>
                    <div class="detail-page-comments-item-content">
                        <div class="detail-page-comments-item-content-text">
                            使用imax观看的话，当然是绝对的值回票价，在两小时的观影中可以获得绝佳的视听感受，不过就个人感觉来说相对较多场景的F1阶段，我可能更觉得开场时的戴通纳比赛在表现力上更合我的胃口。
                            <br />
                            <br />
                            在剧情和部分逻辑上是使用了很多围场中的经典案例改编而成，这种程度的改变当然是可以被接受的，个人认为，作为一个商业片，带给观众的体验是超出预期的。
                        </div>
                    </div>
                </div>
            </div>
            <div style="padding-left: 214px;">
                <div style="font-size: 24px;margin-bottom: 12px;">People You Follow</div>
            </div>
            <div style="padding-left: 214px;overflow-x: scroll;" class="actor-scroll-list">
                <div class="detail-page-actor-infos">
                    <div class="detail-page-actor-infos-item" @click="handleJumpPeople(item)" v-for="item in 12">
                        <div class="detail-page-actor-infos-item-cover"></div>
                        <div class="detail-page-actor-infos-item-info">
                            <div class="detail-page-actor-infos-item-info-title">大卫·科伦斯韦特</div>
                            <div class="detail-page-actor-infos-item-info-subtitle">Superman</div>
                        </div>
                    </div>
                    <div style="width: 212px;height: 1px;flex: none;"></div>
                </div>
            </div>
            <div style="padding-left: 214px;">
                <div style="font-size: 24px;margin-bottom: 12px;">Season / Season 1</div>
            </div>
            <div class="detail-page-seasons">
                <div class="detail-page-seasons-item" v-for="item in 12">
                    <div class="detail-page-seasons-item-cover"></div>
                    <div class="detail-page-seasons-item-info">
                        <div class="detail-page-seasons-item-info-title">Season 1</div>
                        <div class="detail-page-seasons-item-info-subtitle">21 Episodes</div>
                    </div>
                </div>
                <div style="width: 212px;height: 1px;flex: none;"></div>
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
@use "./detail.scss";

.see-all-comments-text {
    font-size: 16px;
    margin-bottom: 4px;
    margin-left: 4px;
    display: inline-block;
    cursor: pointer;
}
.see-all-comments-text:hover {
    color: rgba(0, 0, 0, 0.6);
}
</style>