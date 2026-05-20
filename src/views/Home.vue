<!--
 * @Author: Lincong-pro
 * @Date: 2023-03-14 16:54:37
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-06-27 08:53:15
 * @FilePath: \tky-sfc\src\views\Home.vue
 * @Description: 
 * 
 * Copyright (c) 2023 by VGE, All Rights Reserved. 
-->
<template>
  <!-- 头部组件 -->
  <Title />
  <!-- <TopBid /> -->

  <DTGlobe />
  <keep-alive v-if="$route.meta.keepAlive">
    <router-view></router-view>
  </keep-alive>

  <router-view v-if="!$route.meta.keepAlive"></router-view>
</template>

<script lang="ts" setup>
import DTGlobe from "@/components/DTGlobe/DTGlobe.vue"
import Title from "@/components/Header/Title.vue"
import TopBid from "@/components/Header/headComponents.vue"
</script>

<style lang="scss" scoped></style>
