<template>
  <div id="progress-echarts">
    <!-- <el-tabs @tab-change="handleTabChange" id="border-card" type="border-card">
      <el-tab-pane label="总体进度">
        <div class="warpa" v-show="true">
          <div class="echarts-warpa">
            <div id="maina" class="piea"></div>
          </div>
        </div>
        <div class="warpb" v-show="true">
          <div class="echarts-warpb">
            <div id="mainb" class="pieb"></div>
          </div>
        </div>
      </el-tab-pane>
      <el-tab-pane label="构件进度">
        <div class="warpc" v-show="true">
          <div class="echarts-warpc">
            <div id="mainc" class="piec"></div>
          </div>
        </div>
      </el-tab-pane>
    </el-tabs> -->

    <!-- 左侧面板 -->
    <div class="left-panel">
      <!-- 基本信息 -->
      <div class="panel-section">
        <div class="panel-title">
          <span class="title-icon"></span>
          <span>基本信息</span>
        </div>
        <div class="panel-content info-content">
          <div class="info-row">
            <span class="info-label">项目名称:</span>
            <span class="info-value">{{ basicInfo.projectName }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">项目地址:</span>
            <span class="info-value">{{ basicInfo.projectAddress }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">建设单位:</span>
            <span class="info-value">{{ basicInfo.constructionUnit }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">监理单位:</span>
            <span class="info-value">{{ basicInfo.supervisionUnit }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">项目经理:</span>
            <span class="info-value">{{ basicInfo.projectManager }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">联系电话:</span>
            <span class="info-value">{{ basicInfo.contactPhone }}</span>
          </div>
        </div>
      </div>

      <!-- 项目进度 -->
      <div class="panel-section">
        <div class="panel-title">
          <span class="title-icon"></span>
          <span>项目进度</span>
        </div>
        <div class="panel-content">
          <div class="progress-chart" ref="progressChartRef"></div>
        </div>
      </div>

      <!-- 质量管控 -->
      <div class="panel-section">
        <div class="panel-title">
          <span class="title-icon"></span>
          <span>质量管控</span>
        </div>
        <div class="panel-content">
          <div class="quality-chart" ref="qualityChartRef"></div>
        </div>
      </div>
    </div>

    <!-- 右侧面板 -->
    <div class="right-panel">
      <!-- 人员统计 -->
      <div class="panel-section">
        <div class="panel-title">
          <span class="title-icon"></span>
          <span>人员统计</span>
        </div>
        <div class="panel-content">
          <div class="personnel-stats">
            <div class="stat-item">
              <div class="stat-icon manager-icon">
                <img
                  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2300d4ff'%3E%3Cpath d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/%3E%3C/svg%3E"
                  alt=""
                />
              </div>
              <div class="stat-info">
                <div class="stat-value">{{ personnelStats.managers }}</div>
                <div class="stat-label">管理人员</div>
              </div>
            </div>
            <div class="stat-item">
              <div class="stat-icon worker-icon">
                <img
                  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2300d4ff'%3E%3Cpath d='M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z'/%3E%3C/svg%3E"
                  alt=""
                />
              </div>
              <div class="stat-info">
                <div class="stat-value">{{ personnelStats.workers }}</div>
                <div class="stat-label">劳务人员</div>
              </div>
            </div>
          </div>
          <div class="personnel-chart" ref="personnelChartRef"></div>
        </div>
      </div>

      <!-- 设备统计 -->
      <div class="panel-section">
        <div class="panel-title">
          <span class="title-icon"></span>
          <span>设备统计</span>
        </div>
        <div class="panel-content">
          <div class="equipment-chart" ref="equipmentChartRef"></div>
        </div>
      </div>

      <!-- 安全管控 -->
      <div class="panel-section">
        <div class="panel-title">
          <span class="title-icon"></span>
          <span>安全管控</span>
        </div>
        <div class="panel-content">
          <div class="safety-chart" ref="safetyChartRef"></div>
        </div>
      </div>
    </div>

    <!-- 底部面板 -->
    <div class="bottom-panel">
      <div class="bottom-section">
        <div class="panel-title">
          <span class="title-icon"></span>
          <span>计划与实际对比</span>
        </div>
        <div class="panel-content">
          <div class="comparison-chart" ref="comparisonChartRef"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, onUnmounted, watch, nextTick, ref, reactive } from "vue"
import ComponentControl from "./ComponentControl"
import { HighlightColor } from "./filterB3dmMonitor"
import LayerManager from "@/components/LayerControl/LayerManager"
import { useStore } from "vuex"
import Chart from "./Pie"
import { TabPaneName } from "element-plus"
import { DTScopeEngine } from "@/utils/Common/Viewer"
import * as echarts from "echarts"

const _store = useStore()
let componentControl = undefined

// 图表引用
const progressChartRef = ref<HTMLElement | null>(null)
const qualityChartRef = ref<HTMLElement | null>(null)
const personnelChartRef = ref<HTMLElement | null>(null)
const equipmentChartRef = ref<HTMLElement | null>(null)
const safetyChartRef = ref<HTMLElement | null>(null)
const comparisonChartRef = ref<HTMLElement | null>(null)

// 图表实例
let progressChart: echarts.ECharts | null = null
let qualityChart: echarts.ECharts | null = null
let personnelChart: echarts.ECharts | null = null
let equipmentChart: echarts.ECharts | null = null
let safetyChart: echarts.ECharts | null = null
let comparisonChart: echarts.ECharts | null = null

// 基本信息数据
const basicInfo = reactive({
  projectName: "智慧工地管理平台",
  projectAddress: "重庆市渝北区金开大道西段",
  constructionUnit: "中建三局集团有限公司",
  supervisionUnit: "重庆建工监理有限公司",
  projectManager: "张三",
  contactPhone: "138****8888"
})

// 人员统计数据
const personnelStats = reactive({
  managers: 45,
  workers: 328
})

// 初始化项目进度图表
const initProgressChart = () => {
  if (!progressChartRef.value) return
  progressChart = echarts.init(progressChartRef.value)
  const option = {
    tooltip: {
      trigger: "item",
      backgroundColor: "rgba(0,0,0,0.7)",
      textStyle: { color: "#fff" }
    },
    legend: {
      orient: "vertical",
      right: "5%",
      top: "center",
      textStyle: { color: "#fff", fontSize: 12 },
      itemWidth: 10,
      itemHeight: 10
    },
    series: [
      {
        name: "项目进度",
        type: "pie",
        radius: ["45%", "70%"],
        center: ["35%", "50%"],
        avoidLabelOverlap: false,
        label: {
          show: true,
          position: "center",
          formatter: "68%",
          fontSize: 24,
          fontWeight: "bold",
          color: "#00d4ff"
        },
        emphasis: {
          label: { show: true, fontSize: 26, fontWeight: "bold" }
        },
        labelLine: { show: false },
        data: [
          { value: 68, name: "已完成", itemStyle: { color: "#00d4ff" } },
          { value: 22, name: "进行中", itemStyle: { color: "#f5a623" } },
          { value: 10, name: "未开始", itemStyle: { color: "#4a5568" } }
        ]
      }
    ]
  }
  progressChart.setOption(option)
}

// 初始化质量管控图表
const initQualityChart = () => {
  if (!qualityChartRef.value) return
  qualityChart = echarts.init(qualityChartRef.value)
  const option = {
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(0,0,0,0.7)",
      textStyle: { color: "#fff" }
    },
    grid: { left: "10%", right: "10%", bottom: "15%", top: "15%" },
    xAxis: {
      type: "category",
      data: ["1月", "2月", "3月", "4月", "5月", "6月"],
      axisLine: { lineStyle: { color: "#1a3a4a" } },
      axisLabel: { color: "#7ec8e3" }
    },
    yAxis: {
      type: "value",
      axisLine: { lineStyle: { color: "#1a3a4a" } },
      axisLabel: { color: "#7ec8e3" },
      splitLine: { lineStyle: { color: "#1a3a4a" } }
    },
    series: [
      {
        data: [95, 92, 98, 94, 96, 97],
        type: "bar",
        barWidth: "40%",
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: "#00d4ff" },
            { offset: 1, color: "#0066cc" }
          ]),
          borderRadius: [4, 4, 0, 0]
        }
      }
    ]
  }
  qualityChart.setOption(option)
}

// 初始化人员统计图表
const initPersonnelChart = () => {
  if (!personnelChartRef.value) return
  personnelChart = echarts.init(personnelChartRef.value)
  const option = {
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(0,0,0,0.7)",
      textStyle: { color: "#fff" }
    },
    grid: { left: "10%", right: "5%", bottom: "15%", top: "10%" },
    xAxis: {
      type: "category",
      data: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
      axisLine: { lineStyle: { color: "#1a3a4a" } },
      axisLabel: { color: "#7ec8e3", fontSize: 10 }
    },
    yAxis: {
      type: "value",
      axisLine: { lineStyle: { color: "#1a3a4a" } },
      axisLabel: { color: "#7ec8e3" },
      splitLine: { lineStyle: { color: "#1a3a4a" } }
    },
    series: [
      {
        data: [320, 332, 301, 334, 390, 230, 220],
        type: "line",
        smooth: true,
        symbol: "circle",
        symbolSize: 6,
        lineStyle: { color: "#00d4ff", width: 2 },
        itemStyle: { color: "#00d4ff" },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: "rgba(0,212,255,0.3)" },
            { offset: 1, color: "rgba(0,212,255,0)" }
          ])
        }
      }
    ]
  }
  personnelChart.setOption(option)
}

// 初始化设备统计图表
const initEquipmentChart = () => {
  if (!equipmentChartRef.value) return
  equipmentChart = echarts.init(equipmentChartRef.value)
  const option = {
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(0,0,0,0.7)",
      textStyle: { color: "#fff" }
    },
    grid: { left: "15%", right: "5%", bottom: "15%", top: "10%" },
    xAxis: {
      type: "value",
      axisLine: { lineStyle: { color: "#1a3a4a" } },
      axisLabel: { color: "#7ec8e3" },
      splitLine: { lineStyle: { color: "#1a3a4a" } }
    },
    yAxis: {
      type: "category",
      data: ["塔吊", "升降机", "挖掘机", "混凝土车", "其他"],
      axisLine: { lineStyle: { color: "#1a3a4a" } },
      axisLabel: { color: "#7ec8e3", fontSize: 10 }
    },
    series: [
      {
        data: [12, 8, 15, 20, 25],
        type: "bar",
        barWidth: "50%",
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
            { offset: 0, color: "#0066cc" },
            { offset: 1, color: "#00d4ff" }
          ]),
          borderRadius: [0, 4, 4, 0]
        }
      }
    ]
  }
  equipmentChart.setOption(option)
}

// 初始化安全管控图表
const initSafetyChart = () => {
  if (!safetyChartRef.value) return
  safetyChart = echarts.init(safetyChartRef.value)
  const option = {
    tooltip: {
      trigger: "item",
      backgroundColor: "rgba(0,0,0,0.7)",
      textStyle: { color: "#fff" }
    },
    legend: {
      orient: "vertical",
      right: "5%",
      top: "center",
      textStyle: { color: "#fff", fontSize: 10 },
      itemWidth: 8,
      itemHeight: 8
    },
    series: [
      {
        name: "安全管控",
        type: "pie",
        radius: ["40%", "65%"],
        center: ["35%", "50%"],
        avoidLabelOverlap: false,
        label: { show: false },
        emphasis: {
          label: { show: true, fontSize: 14, fontWeight: "bold" }
        },
        labelLine: { show: false },
        data: [
          { value: 85, name: "安全达标", itemStyle: { color: "#52c41a" } },
          { value: 10, name: "待整改", itemStyle: { color: "#f5a623" } },
          { value: 5, name: "隐患点", itemStyle: { color: "#ff4d4f" } }
        ]
      }
    ]
  }
  safetyChart.setOption(option)
}

// 初始化计划与实际对比图表
const initComparisonChart = () => {
  if (!comparisonChartRef.value) return
  comparisonChart = echarts.init(comparisonChartRef.value)
  const option = {
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(0,0,0,0.7)",
      textStyle: { color: "#fff" }
    },
    legend: {
      data: ["计划进度", "实际进度"],
      textStyle: { color: "#fff", fontSize: 12 },
      top: "5%",
      itemWidth: 20,
      itemHeight: 10
    },
    grid: { left: "5%", right: "5%", bottom: "15%", top: "20%" },
    xAxis: {
      type: "category",
      data: [
        "1月",
        "2月",
        "3月",
        "4月",
        "5月",
        "6月",
        "7月",
        "8月",
        "9月",
        "10月",
        "11月",
        "12月"
      ],
      axisLine: { lineStyle: { color: "#1a3a4a" } },
      axisLabel: { color: "#7ec8e3", fontSize: 11 }
    },
    yAxis: {
      type: "value",
      name: "进度(%)",
      nameTextStyle: { color: "#7ec8e3" },
      axisLine: { lineStyle: { color: "#1a3a4a" } },
      axisLabel: { color: "#7ec8e3" },
      splitLine: { lineStyle: { color: "#1a3a4a" } }
    },
    series: [
      {
        name: "计划进度",
        type: "line",
        smooth: true,
        symbol: "circle",
        symbolSize: 6,
        data: [8, 16, 25, 33, 42, 50, 58, 67, 75, 83, 92, 100],
        lineStyle: { color: "#f5a623", width: 2 },
        itemStyle: { color: "#f5a623" }
      },
      {
        name: "实际进度",
        type: "line",
        smooth: true,
        symbol: "circle",
        symbolSize: 6,
        data: [10, 18, 24, 35, 45, 52, null, null, null, null, null, null],
        lineStyle: { color: "#00d4ff", width: 2 },
        itemStyle: { color: "#00d4ff" },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: "rgba(0,212,255,0.2)" },
            { offset: 1, color: "rgba(0,212,255,0)" }
          ])
        }
      }
    ]
  }
  comparisonChart.setOption(option)
}

// 初始化所有图表
const initAllCharts = () => {
  nextTick(() => {
    initProgressChart()
    initQualityChart()
    initPersonnelChart()
    initEquipmentChart()
    initSafetyChart()
    initComparisonChart()
  })
}

// 窗口大小变化时重新调整图表
const handleResize = () => {
  progressChart?.resize()
  qualityChart?.resize()
  personnelChart?.resize()
  equipmentChart?.resize()
  safetyChart?.resize()
  comparisonChart?.resize()
}

watch(
  () => ({
    lianxuliangID: _store.state.ui_store["lianxuliangID"],
    jianzhiliangID: _store.state.ui_store["jianzhiliangID"],
    dunmaoID: _store.state.ui_store["dunmaoID"],
    zhuangjiID: _store.state.ui_store["zhuangjiID"],
    chengtaiID: _store.state.ui_store["chengtaiID"],
    dunshenID: _store.state.ui_store["dunshenID"]
  }),
  (values) => {
    if (!componentControl) {
      return
    }
    componentControl.contorlByName("连续梁", values.lianxuliangID)
    componentControl.contorlByName("简支梁", values.jianzhiliangID)
    componentControl.contorlByName("墩帽", values.dunmaoID)
    componentControl.contorlByName("桩基", values.zhuangjiID)
    componentControl.contorlByName("承台", values.chengtaiID)
    componentControl.contorlByName("墩身", values.dunshenID)
  }
)

let isFirstControl = true

watch(
  () => ({
    finish: _store.state.ui_store["finish"],
    underConstruct: _store.state.ui_store["underConstruct"],
    notConstruct: _store.state.ui_store["notConstruct"]
  }),
  (values) => {
    if (!componentControl) {
      return
    }
    if (isFirstControl) {
      componentControl.extractFeature() // extract from the unclassified data
      isFirstControl = false
    }

    const map = new Map<HighlightColor, boolean>()
    map.set(HighlightColor.Finish, values.finish)
    map.set(HighlightColor.UnderConstruct, values.underConstruct)
    map.set(HighlightColor.Hidden, values.notConstruct)

    componentControl.controlByClass(map)
  }
)

let layerManager = undefined
let chart = undefined

const handleTabChange = (name: TabPaneName) => {
  //@ts-ignore
  let pageIndex = parseInt(name)
  nextTick(() => {
    chart.drawCharts(pageIndex)
  })
}

onMounted(() => {
  nextTick(() => {
    chart = new Chart()
    chart.drawCharts(0)
  })

  // 初始化仪表盘图表
  initAllCharts()

  // 监听窗口大小变化
  window.addEventListener("resize", handleResize)

  DTScopeEngine.getViewer(() => {
    componentControl = new ComponentControl("三百梯设计模型")
    componentControl.activated()

    layerManager = new LayerManager()
    layerManager.setLayerVisible("三百梯设计模型", "全球地形")
    layerManager.setLayerHidden("逆向建模模型")
  })
})

onUnmounted(() => {
  chart?.dispose?.()
  componentControl?.deactivated?.()
  const mapping = new Map<string, string>([
    ["正常", "finish"],
    ["低风险", "underConstruct"],
    ["高风险", "notConstruct"]
  ])
  // restore layer
  mapping.forEach((value, key) => {
    layerManager?.setLayerHidden?.(key)
  })

  // 销毁图表实例
  progressChart?.dispose()
  qualityChart?.dispose()
  personnelChart?.dispose()
  equipmentChart?.dispose()
  safetyChart?.dispose()
  comparisonChart?.dispose()

  // 移除窗口大小监听
  window.removeEventListener("resize", handleResize)
})
</script>

<style lang="scss" scoped>
#progress-echarts {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 9;
}

/* 面板通用样式 */
.panel-section {
  background: linear-gradient(
    180deg,
    rgba(0, 30, 50, 0.9) 0%,
    rgba(0, 20, 40, 0.85) 100%
  );
  border: 1px solid rgba(0, 180, 255, 0.3);
  border-radius: 4px;
  margin-bottom: 10px;
  overflow: hidden;
  pointer-events: auto;
  box-shadow: 0 0 20px rgba(0, 150, 255, 0.1),
    inset 0 0 20px rgba(0, 100, 150, 0.05);
}

.panel-title {
  display: flex;
  align-items: center;
  padding: 10px 15px;
  background: linear-gradient(
    90deg,
    rgba(0, 150, 255, 0.2) 0%,
    rgba(0, 100, 150, 0.1) 100%
  );
  border-bottom: 1px solid rgba(0, 180, 255, 0.2);
  font-size: 14px;
  font-weight: bold;
  color: #00d4ff;
  text-shadow: 0 0 10px rgba(0, 212, 255, 0.5);
}

.title-icon {
  width: 4px;
  height: 14px;
  background: linear-gradient(180deg, #00d4ff 0%, #0080ff 100%);
  margin-right: 10px;
  border-radius: 2px;
  box-shadow: 0 0 8px rgba(0, 212, 255, 0.6);
}

.panel-content {
  padding: 15px;
}

/* 左侧面板 */
.left-panel {
  position: absolute;
  left: 20px;
  top: 80px;
  width: 320px;
  display: flex;
  flex-direction: column;
}

/* 基本信息样式 */
.info-content {
  padding: 12px 15px;
}

.info-row {
  display: flex;
  margin-bottom: 10px;
  font-size: 13px;
  line-height: 1.6;

  &:last-child {
    margin-bottom: 0;
  }
}

.info-label {
  color: rgba(126, 200, 227, 0.8);
  width: 70px;
  flex-shrink: 0;
}

.info-value {
  color: #ffffff;
  flex: 1;
}

/* 图表容器 */
.progress-chart,
.quality-chart {
  width: 100%;
  height: 160px;
}

/* 右侧面板 */
.right-panel {
  position: absolute;
  right: 20px;
  top: 80px;
  width: 320px;
  display: flex;
  flex-direction: column;
}

/* 人员统计样式 */
.personnel-stats {
  display: flex;
  justify-content: space-around;
  margin-bottom: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(0, 180, 255, 0.15);
}

.stat-item {
  display: flex;
  align-items: center;
}

.stat-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 10px;
  background: rgba(0, 150, 255, 0.15);
  border: 1px solid rgba(0, 180, 255, 0.3);

  img {
    width: 24px;
    height: 24px;
  }
}

.stat-info {
  text-align: left;
}

.stat-value {
  font-size: 22px;
  font-weight: bold;
  color: #00d4ff;
  text-shadow: 0 0 10px rgba(0, 212, 255, 0.5);
  line-height: 1.2;
}

.stat-label {
  font-size: 12px;
  color: rgba(126, 200, 227, 0.8);
}

.personnel-chart {
  width: 100%;
  height: 120px;
}

.equipment-chart {
  width: 100%;
  height: 150px;
}

.safety-chart {
  width: 100%;
  height: 140px;
}

/* 底部面板 */
.bottom-panel {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - 720px);
  min-width: 500px;
  pointer-events: auto;
}

.bottom-section {
  background: linear-gradient(
    180deg,
    rgba(0, 30, 50, 0.9) 0%,
    rgba(0, 20, 40, 0.85) 100%
  );
  border: 1px solid rgba(0, 180, 255, 0.3);
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 0 20px rgba(0, 150, 255, 0.1),
    inset 0 0 20px rgba(0, 100, 150, 0.05);
}

.comparison-chart {
  width: 100%;
  height: 180px;
}

/* 装饰线条动画 */
.panel-section::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, transparent, #00d4ff, transparent);
  animation: scanLine 3s linear infinite;
}

@keyframes scanLine {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

/* 保留原有样式 */
#border-card {
  background-color: rgba(37, 67, 85, 0.8);
  border: 0px;
  box-shadow: none;
}

:deep(.el-tabs__header) {
  background-color: rgba(24, 44, 44, 0) !important;
  border: none !important;
  color: black !important;
}

:deep(.el-tab-pane) {
  height: 450px;
  color: rgba(37, 67, 85, 0.6) !important;
}

:deep(#tab-0),
:deep(#tab-1) {
  width: 100px;
  height: 24px;
  text-align: center;
  color: white;
  line-height: 24px;
  background-color: rgba(0, 0, 0, 0.2);
  margin-left: 10px;
}

:deep(#tab-0:hover),
:deep(#tab-1:hover) {
  background-color: rgba(0, 0, 0, 0.6);
}

.warpa {
  text-align: center;
  height: 200px;
  width: 470px;
  position: absolute;
}

.echarts-warpa {
  display: inline-block;
  --width: 450px;
  --height: 200px;
  width: var(--width);
  height: var(--height);
  #maina {
    width: var(--width);
    height: var(--height);
  }
}

.piea {
  width: 450px;
  height: 200px;
  border: 1px solid #54dcf2;
}

.warpb {
  text-align: center;
  height: 250px;
  width: 470px;
  position: absolute;
  top: 220px;
}

.echarts-warpb {
  display: inline-block;
  width: 450px;
  height: 250px;
}

.pieb {
  width: 450px;
  height: 250px;
  border: 1px solid #54dcf2;
}

.warpc {
  text-align: center;
  height: 450px;
  width: 470px;
  position: absolute;
}

.echarts-warpc {
  display: inline-block;
  width: 450px;
  height: 450px;
}

.piec {
  width: 450px;
  height: 450px;
  border: 1px solid #54dcf2;
}
</style>
