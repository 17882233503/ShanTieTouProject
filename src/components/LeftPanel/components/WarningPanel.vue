<template>
  <!-- 预警面板 -->
  <div class="sc-warning" :style="{ '--size': size * 26.4 + 'px' }">
    <div class="sc-warning-title">预警信息</div>
    <div class="sc-warning-body-title">
      <div
        class="sc-warning-body-title-info"
        v-for="(sub, index) in title"
        :key="index"
      >
        {{ sub }}
      </div>
    </div>
    <div class="sc-warning-animate">
      <div class="sc-warning-body origin">
        <div
          class="sc-warning-body-info"
          v-for="(item, index) in props.warning"
          :key="index"
          :style="{
            '--level': colorMap[item.level],
            '--font-color': fontColor[item.level]
          }"
        >
          <div
            class="sc-warning-body-info-sub"
            v-for="(subitem, subindex) in item"
            :key="subindex"
          >
            {{ subitem }}
          </div>
        </div>
      </div>
      <!-- copy -->
      <div class="sc-warning-body copy">
        <div
          class="sc-warning-body-info"
          v-for="(item, index) in props.warning"
          :key="index"
          :style="{
            //@ts-ignore
            '--level': colorMap[item.level], //@ts-ignore
            '--font-color': fontColor[item.level]
          }"
        >
          <div
            class="sc-warning-body-info-sub"
            v-for="(subitem, subindex) in item"
            :key="subindex"
          >
            {{ subitem }}
          </div>
        </div>
      </div>
      <!-- copyover -->
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, onBeforeMount, ref } from "vue"
const title = ["所属结构", "节段名称", "预警类型", "预警信息"]
const props = defineProps({
  warning: {
    type: Array,
    default: () => []
  }
})
const colorMap = ["#3f87c0", "#d25d2d"]
const fontColor = ["#ffcc33", "#0406ff"]
let size = ref(0)
onBeforeMount(() => {
  size.value = props.warning.length
})
onMounted(() => {
  const divItems = document.querySelectorAll(".sc-warning-body-info")
})
</script>

<style scoped lang="scss">
.sc-warning {
  width: 600px;
  height: 160px;
  background-color: rgba(36, 81, 117, 0.7);
  position: absolute;
  bottom: 12px;
  right: 120px;
  .sc-warning-title {
    width: 100%;
    height: 18%;
    background-color: rgba(39, 82, 115, 1);
    border-bottom: 1px solid rgb(34, 151, 155);
    text-align: center;
    letter-spacing: 2px;
  }
  .sc-warning-body-title {
    width: 100%;
    height: 16%;
    display: flex;
    .sc-warning-body-title-info {
      height: 100%;
      width: calc(16% - 2px);
      text-align: center;
      display: inline-block;
      background-color: rgba(54, 104, 150, 1);
      margin: 0 1px 0 1px;
    }
    .sc-warning-body-title-info:nth-child(3) {
      width: calc(24% - 2px);
    }
    .sc-warning-body-title-info:nth-child(4) {
      width: calc(44% - 2px);
    }
  }
  .sc-warning-animate {
    width: 100%;
    height: 66%;
    overflow: hidden;
    position: absolute;
    top: 34%;
    .sc-warning-body {
      width: 100%;
      height: 100%;
      //overflow: hidden;
      .sc-warning-body-info {
        padding-top: 4px;
        width: 100%;
        height: 25%;
        font-size: 12px;
        background-color: var(--level);
        border-top: #fff solid 2px;
        color: white;
        .sc-warning-body-info-sub {
          height: 100%;
          display: inline-block;
          text-align: center;
          width: calc(16% - 2px);
        }
        .sc-warning-body-info-sub:nth-child(3) {
          width: calc(24% - 2px);
        }
        .sc-warning-body-info-sub:nth-child(4) {
          width: calc(44% - 2px);
        }
        .sc-warning-body-info-sub:last-child {
          display: none;
        }
      }
    }
  }
}

.origin {
  position: absolute;
  top: 0;
  animation: move-on-origin 10s infinite linear;
}
.copy {
  position: absolute;
  top: var(--size);
  animation: move-on-copy 10s infinite linear;
}
@keyframes move-on-origin {
  0% {
    top: 0;
  }
  100% {
    top: calc(0px - var(--size));
  }
}
@keyframes move-on-copy {
  0% {
    top: var(--size);
  }
  100% {
    top: 0;
  }
}
</style>
