<script setup lang="ts">
import { reactive, onUnmounted, ref, computed } from "vue"
import dayjs from "dayjs"
import { useRouter } from "vue-router"

// 导入左侧面板的功能模块
import { roaming, type CallbackFunctionType } from "@/components/LeftPanel/util"

const router = useRouter()

// 时间相关的响应式数据
const dateData = reactive({
  dateDay: "",
  dateWeek: "",
  timing: null as any
})

const weekday = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"]
const timeFn = () => {
  dateData.timing = setInterval(() => {
    dateData.dateDay = dayjs().format("YYYY-MM-DD HH:mm:ss")
    dateData.dateWeek = weekday[dayjs().day()]
  }, 1000)
}

// 左侧面板的功能数据
const callbackFuncs = new Map<
  string,
  { callback: CallbackFunctionType; cancelCB: CallbackFunctionType }
>()

/// 初始化函数操作的对象
const initFunc = () => {
  callbackFuncs.set("roaming", new roaming())
}
initFunc()

// 将所有子菜单项展平，移除分类标题
const flatMenuItems = computed(() => {
  const items: Array<{
    id: number
    name: string
    path?: string
    callback?: any
    cancelCB?: any
    query?: any
  }> = []

  // 工程概况的子菜单
  items.push(
    {
      id: 11,
      name: "首页驾驶舱",
      path: "/home/component/projInfo"
    },
    {
      id: 12,
      name: "无人化巡检",
      callback: callbackFuncs
        .get("roaming")
        ?.callback.bind(callbackFuncs.get("roaming")),
      cancelCB: callbackFuncs
        .get("roaming")
        ?.cancelCB.bind(callbackFuncs.get("roaming"))
    }
  )

  // 进度管理的子菜单
  items.push(
    {
      id: 21,
      name: "桥梁结构监测",
      path: "/home/component/engineerProgress"
    },
    {
      id: 22,
      name: "病害统计",
      path: "/home/component/splitCompare",
      query: {
        leftLayer: "日志进度模型",
        rightLayer: "逆向建模模型"
      }
    },
    {
      id: 23,
      name: "隧道边坡监测",
      path: "/home/component/progressSimula"
    },
    {
      id: 24,
      name: "状态评定",
      path: "/home/component/predict"
    }
  )

  return items
})

// 当前选中的菜单项
const activeMenu = ref<number | null>(null)

// 菜单项点击处理
const handleMenuItemClick = (item: any) => {
  if (item.path) {
    if (item.query) {
      router.push({ path: item.path, query: item.query })
    } else {
      router.push(item.path)
    }
  } else if (item.callback) {
    item.callback()
  }
  activeMenu.value = item.id
}

// 初始化时间
timeFn()

onUnmounted(() => {
  if (dateData.timing) {
    clearInterval(dateData.timing)
  }
})
</script>

<template>
  <div class="header-container">
    <!-- 主标题区域 -->
    <div class="title_wrap">
      <!-- 左侧光效 -->
      <div class="zuojuxing"></div>

      <!-- 右侧光效 -->
      <div class="youjuxing"></div>

      <!-- 底部扫描光效 -->
      <div class="guang"></div>

      <!-- 左侧：主标题 -->
      <div class="main-title-container">
        <div class="main-title">
          <span class="title-text">山铁投综合健康管理系统</span>
          <div class="title-glow"></div>
        </div>
      </div>

      <!-- 中间：菜单项 -->
      <div class="menu-container">
        <div class="horizontal-menu">
          <!-- 直接渲染所有菜单项 -->
          <div
            v-for="item in flatMenuItems"
            :key="item.id"
            class="menu-item"
            :class="{ active: activeMenu === item.id }"
            @click="handleMenuItemClick(item)"
          >
            <span class="item-name">{{ item.name }}</span>
            <div class="item-indicator"></div>
          </div>
        </div>
      </div>

      <!-- 右侧：时间信息 -->
      <div class="timers-container">
        <div class="timers">
          <span class="week">{{ dateData.dateWeek }}</span>
          <span class="time">{{ dateData.dateDay }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.header-container {
  width: 100%;
  position: relative;
}

.title_wrap {
  height: 60px;
  background-image: url("@/assets/iotv-img/top.png");
  background-size: cover;
  background-position: center center;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  overflow: hidden;

  // 伪元素颜色叠加
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      135deg,
      rgba(0, 40, 80, 0.85) 0%,
      rgba(0, 60, 120, 0.8) 50%,
      rgba(0, 40, 80, 0.85) 100%
    );
    z-index: 0;
  }

  // 添加科技感光效
  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: radial-gradient(
        circle at 20% 50%,
        rgba(0, 114, 255, 0.2) 0%,
        transparent 50%
      ),
      radial-gradient(
        circle at 80% 50%,
        rgba(0, 234, 255, 0.2) 0%,
        transparent 50%
      );
    z-index: 0;
  }
}

.guang {
  position: absolute;
  bottom: -10px;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(0, 114, 255, 0.8) 20%,
    rgba(0, 234, 255, 1) 50%,
    rgba(0, 114, 255, 0.8) 80%,
    transparent 100%
  );
  filter: blur(1px);
  animation: scan 3s linear infinite;
  z-index: 2;
}

.zuojuxing,
.youjuxing {
  position: absolute;
  top: 0;
  width: 140px;
  height: 100%;
  z-index: 1;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      rgba(0, 114, 255, 0.3) 0%,
      transparent 100%
    );
  }
}

.zuojuxing {
  left: 0;
  &::before {
    left: 0;
  }
}

.youjuxing {
  right: 0;
  transform: rotate(180deg);
  &::before {
    right: 0;
  }
}

// 左侧主标题容器
.main-title-container {
  position: relative;
  z-index: 3;
  flex-shrink: 0;
  min-width: 300px; // 确保有足够宽度显示完整标题
}

.main-title {
  position: relative;
  text-align: left;
  padding: 0 20px 0 0;

  .title-text {
    font-size: 24px; // 稍微调小以适应新布局
    font-weight: 700;
    letter-spacing: 2px;
    background: linear-gradient(
      92deg,
      #ffffff 0%,
      #ffffff 48.8525390625%,
      #ffffff
    );
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    text-fill-color: transparent;
    position: relative;
    z-index: 1;
    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  }

  .title-glow {
    position: absolute;
    top: 50%;
    left: 0;
    transform: translateY(-50%);
    width: 100%;
    height: 100%;
    background: linear-gradient(
      92deg,
      #0072ff 0%,
      #00eaff 48.8525390625%,
      #01aaff 100%
    );
    filter: blur(15px);
    opacity: 0.3;
    z-index: 0;
  }
}

// 中间菜单容器
.menu-container {
  position: relative;
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 3;
  padding: 0 20px;
}

.horizontal-menu {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  gap: 0;
  z-index: 1;
}

.menu-item {
  position: relative;
  height: 100%;
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0 20px;

  &:hover {
    background: rgba(0, 114, 255, 0.2);

    .item-name {
      color: #ffffff;
    }

    &::after {
      content: "";
      position: absolute;
      bottom: 0;
      left: 20%;
      right: 20%;
      height: 3px;
      background: linear-gradient(90deg, #0072ff 0%, #00eaff 50%, #0072ff 100%);
      border-radius: 2px 2px 0 0;
    }
  }

  &.active {
    background: rgba(0, 114, 255, 0.3);

    .item-name {
      color: #ffffff;
      font-weight: 600;
    }

    &::after {
      content: "";
      position: absolute;
      bottom: 0;
      left: 20%;
      right: 20%;
      height: 3px;
      background: linear-gradient(90deg, #0072ff 0%, #00eaff 50%, #0072ff 100%);
      border-radius: 2px 2px 0 0;
    }
  }

  .item-name {
    font-size: 16px;
    font-weight: 500;
    color: #b0d7ff;
    white-space: nowrap;
    transition: color 0.3s ease;
  }

  .item-indicator {
    position: absolute;
    right: 8px;
    top: 50%;
    transform: translateY(-50%);
    width: 6px;
    height: 6px;
    background: #00eaff;
    border-radius: 50%;
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover .item-indicator {
    opacity: 1;
  }
}

// 右侧时间容器
.timers-container {
  position: relative;
  z-index: 3;
  flex-shrink: 0;
  min-width: 200px;
  display: flex;
  justify-content: flex-end;
}

.timers {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  font-family: "Microsoft YaHei", "Arial", sans-serif;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);

  .week {
    font-size: 16px;
    font-weight: 500;
    color: #d7f6ff;
  }

  .time {
    font-size: 14px;
    font-weight: 400;
    color: #f6fafc;
    letter-spacing: 0.5px;
  }
}

@keyframes scan {
  0% {
    opacity: 0.5;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0.5;
  }
}

@media (max-width: 1200px) {
  .title_wrap {
    padding: 0 10px;
  }

  .main-title-container {
    min-width: 200px;
  }

  .main-title .title-text {
    font-size: 20px;
    letter-spacing: 1px;
  }

  .menu-container {
    padding: 0 10px;
  }

  .menu-item {
    padding: 0 12px;

    .item-name {
      font-size: 14px;
    }
  }

  .timers {
    .week {
      font-size: 14px;
    }

    .time {
      font-size: 12px;
    }
  }
}

@media (max-width: 768px) {
  .title_wrap {
    flex-direction: column;
    height: auto;
    min-height: 100px;
    padding: 10px;
  }

  .main-title-container,
  .menu-container,
  .timers-container {
    width: 100%;
    min-width: auto;
    justify-content: center;
    margin-bottom: 10px;
  }

  .main-title {
    text-align: center;
    padding: 0;
  }

  .horizontal-menu {
    flex-wrap: wrap;
    justify-content: center;
  }

  .menu-item {
    padding: 8px 12px;
  }

  .timers {
    align-items: center;
  }
}
</style>
