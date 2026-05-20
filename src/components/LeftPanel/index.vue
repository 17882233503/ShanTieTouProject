<!--
 * @Author: Lincong-pro
 * @Date: 2023-06-26 15:39:00
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-08-29 20:03:18
 * @FilePath: \daduhe-sfc\src\components\LeftPanel\index.vue
 * @Description: 左侧功能面板
 * Copyright (c) 2023 by VGE, All Rights Reserved. 
-->
<template>
  <div class="container">
    <ToolTree :data="data" />
  </div>
</template>

<script lang="ts" setup>
import ToolTree from "./ToolTree.vue"

import { FoldTreeNode, roaming, type CallbackFunctionType } from "./util"

const callbackFuncs = new Map<
  string,
  { callback: CallbackFunctionType; cancelCB: CallbackFunctionType }
>()

/// 初始化函数操作的对象
const initFunc = () => {
  callbackFuncs.set("roaming", new roaming())
}
initFunc()

//@ts-ignore
const data: Array<FoldTreeNode> = [
  {
    id: 1,
    name: "工程概况",
    children: [
      {
        id: 11,
        name: "工程介绍",
        path: "/home/component/projInfo"
      },
      {
        id: 12,
        name: "工程漫游",
        callback: callbackFuncs
          .get("roaming")
          .callback.bind(callbackFuncs.get("roaming")),
        cancelCB: callbackFuncs
          .get("roaming")
          .cancelCB.bind(callbackFuncs.get("roaming"))
      }
    ],
    collapsed: true
  },
  {
    id: 2,
    name: "进度管理",
    children: [
      {
        id: 21,
        name: "工程进度",
        path: "/home/component/engineerProgress"
      },
      {
        id: 22,
        name: "进度校核",
        path: "/home/component/splitCompare",
        query: {
          leftLayer: "日志进度模型",
          rightLayer: "逆向建模模型"
        }
      },
      {
        id: 23,
        name: "进度模拟",
        path: "/home/component/progressSimula"
      },
      {
        id: 24,
        name: "进度推演",
        path: "/home/component/predict"
      }
    ],
    collapsed: false
  }
]
</script>

<style lang="scss" scoped>
.container {
  z-index: 9;
  position: absolute;
  width: 207px;
  height: 586px;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  background-image: url("@/assets/images/leftTree/u12.svg");
  background-color: rgb(36, 74, 102);
  border-radius: 14px;
}
</style>
