<template>
  <TableInfo
    v-if="tableData.length > 0"
    :show-predict="false"
    :table-data="tableData"
  />
  <div id="compareContainer">
    <transition name="slide-left">
      <div class="leftPanel" v-if="data.lShow">{{ route.query.leftLayer }}</div>
    </transition>
    <transition name="slide-right">
      <div class="rightPanel" v-if="data.rShow">
        {{ route.query.rightLayer }}
      </div>
    </transition>
  </div>
  <div class="controller">
    <div class="demonstration">当前校核日期: {{ deadline }}</div>
    <el-date-picker
      v-model="deadline"
      type="datetime"
      placeholder="Select date and time"
      format="YYYY/MM/DD"
      value-format="YYYY-MM-DD HH:mm:ss"
    />
    <el-switch @change="handleSwitch" v-model="isPlay"></el-switch>
  </div>
  <Legend v-if="isPlay" :data="legendData"></Legend>
  <WarningPanel :warning="warning" />
</template>

<script lang="ts" setup>
import { useRoute } from "vue-router"
import { Transition, onMounted, onUnmounted, reactive, ref } from "vue"
import { CompareLayers, CompareMode } from "./CompareLayers"
import { DTScopeEngine } from "@/utils/Common/Viewer"
import { flytoControl } from "@/utils/CameraControl"
import { Cartesian3 } from "Cesium"
import SplitCompare from "./ProgressCheck"
import TableInfo from "./TableInfo.vue"
import LayerManager from "@/components/LayerControl/LayerManager"
//@ts-ignore预警数据
import warning from "@/data/EarlyWarning.json"
import WarningPanel from "./WarningPanel.vue"
import Legend from "@/components/Common/Legend.vue"

const route = useRoute()

const isPlay = ref<boolean>(false)
const defaultTime = new Date("2022/06/13")

const deadline = ref("2022-06-13 00:00:00")

const data = reactive({
  lShow: false,
  rShow: false
})

const legendData = new Map([
  ["施工中", "rgba(0,255,0,1)"],
  ["完工", "rgba(255,255,255,0.6)"],
  ["校核问题", "rgba(255,0,0,0.6)"]
])

const tableData = reactive([])

let compare: CompareLayers | undefined = undefined

/**
 * @description: 卷帘分析
 * @param {Array} left 左侧图层数据
 * @param {Array} right 右侧图层数据
 * @param {Boolean} active 关闭 | 开启
 * @param {CompareMode} mode 卷帘的模式
 * @return {void}
 */
const chooseCompare = (left, right, active, mode) => {
  if (active) {
    compare.initLayers(left, right)
    switch (mode) {
      case CompareMode.SplitV1: {
        compare.compare_with_2viewer()
        break
      }
      case CompareMode.SplitV2: {
        compare.compare_with_2viewer_()
        break
      }
      case CompareMode.SplitV3: {
        compare.compare_with_2viewer__()
        break
      }
      default:
        compare.compare()
    }
  } else {
    compare.recover()
  }
}

/**
 * @description: 图层激活
 * @return {void}
 */
const activate = () => {
  let visible = true
  DTScopeEngine.getViewer(() => {
    let destination = Cartesian3.fromDegrees(
      106.3381747,
      29.3881451,
      294.1610028
    )
    let orientation = {
      heading: 5.869368569880743,
      pitch: -0.08802533222573472,
      roll: 6.282027730074848
    }
    let cameraPosition = { position: destination, orientation: orientation }
    flytoControl(DTScopeEngine.viewer, cameraPosition, 3, null)
    chooseCompare(
      "三百梯设计模型",
      "逆向建模模型",
      visible,
      CompareMode.Default
    )
  })
}

/**
 * @description: 图层关闭
 * @return {void}
 */
const deactivate = () => {
  let visible = false
  chooseCompare("三百梯设计模型", "逆向建模模型", visible, CompareMode.Default)
}

// 左右检核工具
let splitCompare: undefined | SplitCompare = undefined

const handleSwitch = () => {
  splitCompare.hiddenOtherGLB(isPlay.value)
}

/**
 * @description: 用户点击之后的回调函数
 * @param {number} index
 * @param {object} data
 * @return {void}
 */
const onDataChanged = function (index, data) {
  tableData[index] = data
}

const onDeactivate = function () {
  tableData.splice(0, tableData.length)
}

let layerManager = undefined
onMounted(() => {
  data.lShow = true // 触发浮入动画
  data.rShow = true

  layerManager = new LayerManager()
  layerManager.setLayerVisible("三百梯设计模型", "逆向建模模型", "全球地形")

  splitCompare = new SplitCompare("三百梯设计模型", "逆向建模模型")
  splitCompare.setVueCallback(
    [onDataChanged, onDeactivate],
    [onDataChanged, onDeactivate]
  )
  splitCompare.activated()

  compare = new CompareLayers({
    viewer: DTScopeEngine.viewer
  })
  activate()
})

onUnmounted(() => {
  deactivate()

  splitCompare.deactivated()
})
</script>

<style lang="scss" scoped>
#compareContainer {
  position: absolute;
  top: 120px;
  width: 100%;
  height: 300px;
  --board-width: 300px;
  --board-height: 60px;
  font-size: 28px;
  letter-spacing: 8px;

  .leftPanel {
    text-align: right;
    position: absolute;
    padding-right: 50px;
    left: 200px;
    width: var(--board-width);
    height: var(--board-height);
    line-height: var(--board-height);
    border-radius: 15px;
    background: linear-gradient(90deg, #0000, #235175);
    text-shadow: 0 0 1px #fff, 0 0 30px #228dff, 0 0 50px #228dff;
  }
  .rightPanel {
    text-align: left;
    padding-left: 50px;
    position: absolute;
    background-color: aqua;
    right: 200px;
    background-color: pink;
    width: var(--board-width);
    height: var(--board-height);
    line-height: var(--board-height);
    border-radius: 15px;
    background: linear-gradient(-90deg, #0000, #235175);
    text-shadow: 0 0 1px #fff, 0 0 30px #228dff, 0 0 50px #228dff;
  }

  .slide-left-enter-active,
  .slide-left-leave-active {
    transition: all 3s;
  }
  .slide-left-enter-from,
  .slide-left-leave-to {
    transform: translateX(-200px);
    opacity: 0;
  }

  .slide-right-enter-active,
  .slide-right-leave-active {
    transition: all 3s;
  }
  .slide-right-enter-from,
  .slide-right-leave-to {
    transform: translateX(200px);
    opacity: 0;
  }
}

.controller {
  position: absolute;
  bottom: 10px;
  left: 10px;
}
</style>
