<!--
 * @Author: Lincong-pro
 * @Date: 2023-06-27 09:22:19
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-12-14 23:29:16
 * @FilePath: \Component\src\components\LeftPanel\components\ProgressSimula.vue
 * @Description: 
 * Copyright (c) 2023 by VGE, All Rights Reserved. 
-->
<template>
  <TableInfo
    v-if="tableData.length > 0"
    :show-predict="false"
    :table-data="tableData"
  />
  <div class="pro-container">
    <el-switch
      v-model="isPlay"
      @change="handleChange(Mode.Month)"
      active-text="关闭模拟"
      inactive-text="按月模拟"
      style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
      inline-prompt
    ></el-switch>
    <el-switch
      v-model="isDayPlay"
      class="move-left"
      @change="handleChange(Mode.Day)"
      active-text="关闭模拟"
      inactive-text="按日模拟"
      style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
      inline-prompt
    ></el-switch>
    <el-slider v-model="transparentDegree" @input="handleInput" />
    <el-progress
      :text-inside="true"
      :stroke-width="10"
      :percentage="progress"
    ></el-progress>
    <ul>
      <li
        class="progressNode"
        :class="index == 0 || index == data.length - 1 ? 'biggerStar' : ''"
        v-for="(label, index) in data"
        :key="index"
        @click="showProgress(index)"
      >
        <span>{{ label }}</span>
      </li>
    </ul>
    <div
      element-loading-text=""
      v-loading="isDayPlay"
      element-loading-background="transparent"
      class="loading-area"
    >
      <p v-if="isDayPlay">{{ loadingMsg }}</p>
    </div>
  </div>
  <Legend v-if="isPlay || isDayPlay" :data="legendData" />
</template>

<script lang="ts" setup>
import { onMounted, onUnmounted, ref, reactive } from "vue"
import { ProgressSimulation, Mode } from "./ProgressSimulation"
import TableInfo from "./TableInfo.vue"
import LayerManager from "@/components/LayerControl/LayerManager"
import Legend from "@/components/Common/Legend.vue"

// 执行进度标签
const data = [
  "21年3月",
  "21年4月",
  "21年5月",
  "21年6月",
  "21年7月",
  "21年8月",
  "21年9月",
  "21年10月",
  "21年11月",
  "21年12月",
  "22年1月",
  "22年2月",
  "22年3月",
  "22年4月",
  "22年5月",
  "22年6月",
  "22年7月",
  "22年8月",
  "22年9月",
  "22年10月",
  "22年11月",
  "22年12月",
  "23年1月",
  "23年2月",
  "23年3月",
  "23年4月",
  "23年5月",
  "23年6月",
  "23年7月"
]

const legendData = new Map([
  ["施工中", "rgba(0,255,0,0.6)"],
  ["完工", "rgba(255,255,255,0.6)"]
])

let preHighIndex = 0

// 控制当前程序是否继续播放
const isPlay = ref<boolean>(false)
const isDayPlay = ref<boolean>(false)
let loadingMsg = ref<string>("")

// 播放进度条
const progress = ref<number>(0)
let progressSimula: undefined | ProgressSimulation = undefined

// 控制地形透明度
const transparentDegree = ref<number>(0)

const tableData = reactive([])

const onDataChanged = function (data) {
  tableData[0] = data
}

const onDeactivate = function () {
  tableData.splice(0, tableData.length)
}

let layerManager = undefined

/**
 * @description: 外部控制vue中的响应式变量
 * @param {number} monthNumber 月份（控制上方进度条）
 * @param {number} progressNum 文本显示的进度
 * @param {number} monthProgess 当月上传记录的数量
 * @param {Date} date 当前的日期
 * @return {void}
 */
const updateLoadingMessage = (
  monthNumber: number,
  progressNum: number,
  monthProgess,
  date: Date
) => {
  // loadingMsg.value = progressNum + "%"
  //@ts-ignore
  loadingMsg.value = date.format()

  if (progressNum == 100.0) {
    isDayPlay.value = false
    progressSimula.deactivated() // control scene
    animationControl(0, 0) // control animation
    return
  }

  animationControl(monthNumber, monthProgess) // 星星进度 + 进度条进度（真实的月份进度 + 月份中的记录次数）
}

onMounted(() => {
  //@ts-ignore --- 初始化默认为0
  let domNode = document.getElementsByClassName("progressNode")[preHighIndex]
  domNode.classList.add("highlight")

  progressSimula = new ProgressSimulation("三百梯设计模型")

  // ts中数据改变调用vue回调
  progressSimula.setVueCalback(onDataChanged, onDeactivate)
  progressSimula.setMessageCallback(updateLoadingMessage)
  progressSimula.activated() // 开始收集 b3dm 并跳转到特定视角 - 绑定点击事件

  layerManager = new LayerManager()
  layerManager.setLayerVisible("三百梯设计模型", "全球地形")
  layerManager.setLayerHidden("逆向建模模型")
})

const handleChange = (mode: Mode) => {
  if (isDayPlay.value || isPlay.value) {
    progressSimula.activated()
    progressSimula.simulation(mode)
  } else {
    progressSimula.deactivated() // control scene
    animationControl(0, 0) // control animation
  }
}

const handleInput = () => {
  progressSimula.changeTerrainTransparent(transparentDegree.value)
}

onUnmounted(() => {
  progressSimula.deactivated() //@ts-ignore
  progressSimula = null // free memory
})

// 使用 Promise 封装的 sleep 函数
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * @description: 星星动画控制
 * @param {number} startCount
 * @param {number} monthProgess
 * @return {void}
 */
function animationControl(startCount, monthProgess = 0) {
  // 切换进度
  progress.value =
    (startCount * 100) / (data.length - 1) +
    (monthProgess * 100) / (data.length - 1)

  // eslint-disable-next-line @typescript-eslint/no-empty-function
  let promise = new Promise((resolve) => {
    //@ts-ignore
    resolve()
  })

  let step = 10 / (Math.abs(preHighIndex - startCount) + 3)
  // let step = 0

  let domNodes = document.getElementsByClassName("progressNode")

  if (preHighIndex > startCount) {
    let domNodes = document.getElementsByClassName("progressNode")
    for (let i = preHighIndex; i > startCount; --i) {
      promise = promise.then(async () => {
        await sleep(step)
        domNodes[i].classList.remove("highlight")
      })
    }
  } else {
    for (let i = preHighIndex + 1; i <= startCount; i++) {
      promise = promise.then(async () => {
        await sleep(step)
        domNodes[i].classList.add("highlight")
      })
    }
  }

  preHighIndex = startCount
}

/**
 * @description: 显示进度信息
 * @param {number} index
 * @return {void}
 */
const showProgress = function (index: number) {
  if (preHighIndex == index) {
    return
  }
  if (isPlay.value) {
    animationControl(index)

    progressSimula.showFrame(index)
  }
}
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
  height: 180px;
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
