<!--
 * @Author: Lincong-pro
 * @Date: 2023-06-24 07:52:43
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-07-03 15:46:13
 * @FilePath: \tky-sfc\src\views\ComponentLevel\index.vue
 * @Description: 构件级项目首页
 * Copyright (c) 2023 by VGE, All Rights Reserved. 
-->
<template>
  <!-- 左侧组件 -->
  <RouterView />
  <transition name="slide-leftPanel">
    <div class="container-left" v-show="data.leftPanel">
      <!-- <LeftPanel></LeftPanel> -->
      <LayerControl></LayerControl>
    </div>
  </transition>

  <!-- 右侧组件 -->
  <transition name="slide-rightPanel">
    <div class="container-right" v-show="data.rightPanel">
      <!-- <LayerControl></LayerControl> -->
    </div>
  </transition>
</template>

<script setup lang="ts">
import LayerControl from "@/components/LayerControl/index.vue"
import LeftPanel from "@/components/LeftPanel/index.vue"
import { reactive, onMounted } from "vue"

const data = reactive({
  leftPanel: false,
  rightPanel: false
})

onMounted(() => {
  data.leftPanel = true // 出发进入动画
  data.rightPanel = true
})
</script>

<style lang="scss" scoped>
.container-left {
  --y-offset: -150px;
  position: absolute;
  width: 207px;
  height: 586px;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
}

.container-right {
  position: absolute;
  width: 207px;
  height: 586px;
  top: 50%;
  right: 10px;
  transform: translateY(-50%);
}

.slide-leftPanel-enter-active,
.slide-leftPanel-leave-active {
  transition: all 3s;
}
.slide-leftPanel-enter-from,
.slide-leftPanel-leave-to {
  transform: translateX(-400px);
  opacity: 0;
}

.slide-rightPanel-enter-active,
.slide-rightPanel-leave-active {
  transition: all 3s;
}
.slide-rightPanel-enter-from,
.slide-rightPanel-leave-to {
  transform: translateX(400px);
  opacity: 0;
}
</style>
