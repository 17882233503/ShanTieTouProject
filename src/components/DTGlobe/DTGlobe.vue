<!--
 * @Author: Guo yongxin
 * @Date: 2022-08-02 22:06:26
 * @LastEditTime: 2023-06-28 10:47:37
 * @LastEditors: Lincong-pro
 * @Description: Initialize DTScope CesiumJS Engine Viewer.
 * @FilePath: \tky-sfc\src\components\DTGlobe\DTGlobe.vue
-->

<template>
  <div class="cesiumdiv">
    <div
      id="cesiumContainer"
      :class="cursorTypeStyle"
      @wheel.prevent="cursorZoom()"
    />
  </div>
</template>

<script setup>
import { useStore } from "vuex"
import { DTScopeEngine } from "@/utils/Common/Viewer"
import { CURSORTYPE } from "@/store/mutations-type"
import { AvoidDebounce } from "@/utils/AvoidDebounce/AvoidDebounce"
import {
  computed,
  getCurrentInstance,
  onBeforeMount,
  onBeforeUnmount,
  onMounted
} from "vue"
import { nextTick } from "vue"

let preCursorType = undefined
const ctx = getCurrentInstance()
const _this = ctx.appContext.config.globalProperties
//store属性
const store = useStore()
//计算属性
let cursorType = computed(() => store.state.cursorType)
let changeCursorType = (payLoad) =>
  store.commit("dtglobe_store/changeCursorType", payLoad)

const cursorTypeStyle = computed(() => {
  let cursor = cursorType
  let styleStr = ""
  switch (cursor.value) {
    case CURSORTYPE.ZOOM: {
      styleStr = "zoomStyle"
      break
    }
    case CURSORTYPE.DRAW: {
      styleStr = "drawStyle"
      break
    }
    case CURSORTYPE.SELECT: {
      styleStr = "selectStyle"
      break
    }
    default: {
      styleStr = "panStyle"
    }
  }
  return styleStr
})

onBeforeMount(() => {
  nextTick(() => {
    DTScopeEngine.getInstance(_this)
  })
})

onMounted(() => {
  loopRender()
})
let animateId = null
function loopRender() {
  animateId = requestAnimationFrame(loopRender)
  let viewer = DTScopeEngine.viewer

  if (viewer) {
    viewer.render()
  }
}

onBeforeUnmount(() => {
  DTScopeEngine.destroy()
})

/**
 * @description: Control Zoom Event to Change Cursor Style
 */
function cursorZoom() {
  if (undefined == preCursorType) {
    preCursorType = cursorType
  }
  changeCursorType(CURSORTYPE.ZOOM)

  debounceZoom()
}
/**
 * @description: Avoid Function Debounce.
 * @param {*} function
 * @return {void}
 */
function debounceZoom() {
  AvoidDebounce(function () {
    changeCursorType(preCursorType)
    preCursorType = undefined
  }, 150)
}
</script>

<style>
#cesiumContainer {
  height: 100%;
}

.cesiumdiv {
  /* margin-top: -5px; */
  z-index: 0;
  width: 100%;
  height: 100%;
}

.cesium-widget-credits {
  display: none !important;
}

.center-viewer-bottom {
  display: none !important;
}

.cesium-widget canvas {
  height: 100% !important;
}

.panStyle {
  cursor: url("@/assets/images/cursor/pan.png") 8 8, auto;
}

.zoomStyle {
  cursor: url("@/assets/images/cursor/zoom.png") 24 24, auto;
}
</style>
