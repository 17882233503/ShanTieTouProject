<!--
 * @Author: Lincong-pro
 * @Date: 2023-06-27 09:22:19
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-12-14 23:40:28
 * @FilePath: \Component\src\components\LeftPanel\components\ProgressPredict.vue
 * @Description: 
 * Copyright (c) 2023 by VGE, All Rights Reserved. 
-->
<template>
  <TableInfo
    v-if="tableData.length > 0"
    :show-predict="true"
    :table-data="tableData"
  />
  <div class="pro-container">
    <el-switch
      v-model="isPlay"
      @change="handleChange(Mode.Day)"
      active-text="关闭模拟"
      inactive-text="按天自动模拟"
      style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
      inline-prompt
    ></el-switch>
    <el-slider v-model="transparentDegree" @input="handleInput" />
    <div
      element-loading-text=""
      v-loading="isPlay"
      element-loading-background="transparent"
      class="loading-area"
    >
      <p v-if="isPlay">{{ loadingMsg }}</p>
    </div>
  </div>
  <Legend v-if="isPlay" :data="legendData" />
</template>

<script lang="ts" setup>
import { onMounted, onUnmounted, ref, reactive } from "vue"
import { ProgressPredict } from "./ProgressPredict"
import { Mode } from "./ProgressSimulation"
import TableInfo from "./TableInfo.vue"
import LayerManager from "@/components/LayerControl/LayerManager"
import Legend from "@/components/Common/Legend.vue"

let preHighIndex = 0

// 控制当前程序是否继续播放
const isPlay = ref<boolean>(false)
let loadingMsg = ref<string>("")

let progressPredict: undefined | ProgressPredict = undefined

// 控制地形透明度
const transparentDegree = ref<number>(0)

const tableData = reactive([])

const legendData = new Map([
  ["工期预测", "rgba(0, 198, 247, 0.6)"],
  ["提前完工", "rgba(0,255,0,0.6)"],
  ["延迟完工", "rgba(255,0,0,0.6)"],
  ["正常状态", "rgba(255,255,255,0.9)"]
])

const onDataChanged = function (data) {
  tableData[0] = data
}

const onDeactivate = function () {
  tableData.splice(0, tableData.length)
}

let layerManager = undefined

/**
 * @description: 外部控制vue中的响应式变量
 * @param {number} progress
 * @param {string} msg
 * @return {void}
 */
const updateLoadingMessage = (progress: number, msg: string) => {
  loadingMsg.value = msg
  if (progress == 100) {
    isPlay.value = false
    progressPredict.deactivated() // control scene
  }
}

onMounted(() => {
  progressPredict = new ProgressPredict("三百梯设计模型")

  // ts中数据改变调用vue回调
  progressPredict.setVueCalback(onDataChanged, onDeactivate)
  progressPredict.setMessageCallback(updateLoadingMessage)
  progressPredict.activated() // 开始收集 b3dm 并跳转到特定视角 - 绑定点击事件

  layerManager = new LayerManager()
  layerManager.setLayerVisible("三百梯设计模型", "全球地形")
  layerManager.setLayerHidden("逆向建模模型")
})

const handleChange = (mode: Mode) => {
  if (isPlay.value) {
    progressPredict.activated()
    progressPredict.simulation(mode)
  } else {
    progressPredict.deactivated() // control scene
  }
}

const handleInput = () => {
  progressPredict.changeTerrainTransparent(transparentDegree.value)
}

onUnmounted(() => {
  progressPredict.deactivated() //@ts-ignore
  progressPredict = null // free memory
})
</script>

<style lang="scss" scoped>
.el-switch {
  position: absolute;
  left: 18px;
  bottom: -1px;
}
.move-left {
  position: absolute;
  left: 98px;
  bottom: -1px;
}

.el-slider {
  position: absolute;
  left: 200px;
  bottom: -1px;
  width: 200px;
}

.loading-area {
  position: absolute;
  width: 200px;
  height: 40px;
  right: 50px;
  bottom: 5px;
  p {
    position: absolute;
    display: inline-block;
    line-height: 40px;
    right: 0;
    vertical-align: middle;
  }
}

.pro-container {
  box-sizing: border-box;
  background-color: rgba(37, 75, 102, 0.498039215686275);
  border: 1px solid rgba(129, 211, 248, 1);
  position: absolute;
  bottom: 50px;
  left: 50%;
  transform: translateX(-50%);
  height: 50px;
  --pro-container-width: 1396px;
  width: var(--pro-container-width);
  ul {
    display: flex;
    flex-grow: flex-start;
    position: relative;
    top: 22px;
    list-style: none;
    padding: 0;
    --ul-container-width: calc(var(--pro-container-width) - 23.67px);
    width: var(--ul-container-width);
    margin: auto; // 居中
    li {
      display: inline-block;
      width: calc(var(--ul-container-width) / 23);
      text-align: center; // span居中

      &::before {
        margin-top: -18px;
        content: "";
        background: url("@/assets/images/leftTree/star.svg") no-repeat;
        background-size: 100% 100%;
        display: block;
        width: 22px;
        height: 22px;
        margin-left: calc(calc(100% - 20px) / 2);
        margin-bottom: 10px;
        cursor: pointer;
      }
      span {
        display: inline-block;
        // width: calc(100% - 20px);
        width: calc(100% - 30px);
        margin: auto;
        word-break: break-all;
      }
    }
    .biggerStar {
      &::before {
        margin-top: -24px;
        content: "";
        background: url("@/assets/images/leftTree/star.svg") no-repeat;
        background-size: 100% 100%;
        display: block;
        height: 31px;
        --block-width: 31px;
        width: var(--block-width);
        margin-left: calc(calc(100% - var(--block-width)) / 2);
        margin-bottom: 8px; // 调整一点
      }
    }
    .highlight {
      color: aqua;
      &::before {
        background: url("@/assets/images/leftTree/star-highlight.svg") no-repeat;
        background-size: 100% 100%;
      }
    }
  }
}
// element plus的内置变量
.el-progress--line {
  position: relative;
  width: calc(var(--pro-container-width) - 80px);
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
}

:deep(.el-progress-bar__innerText) {
  display: none;
}
</style>
