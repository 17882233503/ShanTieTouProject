<!--
 * @Author: Lincong-pro
 * @Date: 2023-06-26 15:47:54
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-07-04 11:06:13
 * @FilePath: \tky-sfc\src\components\LeftPanel\ToolTree.vue
 * @Description: 工具树
 * Copyright (c) 2023 by VGE, All Rights Reserved. 
-->
<template>
  <div id="foldtree"></div>
</template>

<script lang="ts" setup>
import { FoldTreeNode } from "./util"
import { onMounted, getCurrentInstance } from "vue"
import { useRouter } from "vue-router"
import { ElMessageBox } from "element-plus"
import { DTScopeEngine } from "@/utils/Common/Viewer"
import { defined, Color } from "Cesium"

const props = defineProps<{ data: Array<FoldTreeNode> }>()
// 记录之前执行的函数-用于停止
let preRunningTask = undefined

const id2dom = new Map<number, HTMLElement>()

const router = useRouter()
const { appContext } = getCurrentInstance()

let preDomId = -1

/**
 * @description: 刷新根节点
 * @param {FoldTreeNode} node
 * @return {void}
 */
function refreshToolNode(node: FoldTreeNode) {
  // 叶子结点
  if (node.children == undefined) {
    return
  }
  if (node.collapsed) {
    for (let i = 0; i < node.children.length; i++) {
      let nodeId = node.children[i].id // 刷新当前子节点状态
      let domNode = id2dom.get(nodeId)
      domNode.style.display = node.collapsed ? "none" : "block"
      refreshToolNode(node.children[i]) // 递归刷新子节点
    }
  }
}

/**
 * @description: 绘制工具栏节点
 * @param {FoldTreeNode} node
 * @return {HTMLElement}
 */
function createTreeNode(node: FoldTreeNode) {
  let curNode = document.createElement("div")
  let textNode = document.createTextNode(node.name)
  curNode.appendChild(textNode)
  id2dom.set(node.id, curNode)

  let groupNode = undefined

  if (node.children != undefined) {
    curNode.addEventListener("click", (event) => {
      event.stopPropagation()
      if (node.children != undefined) {
        // 需要折叠
        node.collapsed = !node.collapsed
        //  hidden child nodes
        for (let i = 0; i < node.children.length; i++) {
          let nodeId = node.children[i].id
          let domNode = id2dom.get(nodeId)
          domNode.style.display = node.collapsed ? "none" : "block"
        }
      }
    })

    curNode.classList.add("parentNode")
    groupNode = document.createElement("div") // parent node
    groupNode.appendChild(curNode)
    // child node
    for (let childNode of node.children) {
      const childDomNode = createTreeNode(childNode)

      // eslint-disable-next-line no-loop-func
      childDomNode.addEventListener("click", (event) => {
        event.stopPropagation()

        let preDomNode = id2dom.get(preDomId)
        preDomNode?.classList.remove("highlight")
        childDomNode.classList.add("highlight")
        preDomId = childNode.id

        if (childNode.path != undefined) {
          // 子路由切换逻辑
          preRunningTask?.cancelCB() // 清理上一个场景
          router.push({
            path: childNode.path, // @ts-ignore
            query: childNode.query
          })
        } else if (childNode.callback != undefined) {
          // 局部执行函数逻辑
          // step1 切换到父级路由
          router.push("/home/component")
          // step2 回调函数执行
          childNode.callback()
          preRunningTask = childNode
        } else {
          ElMessageBox.confirm(
            "请检查 id:" + childNode.id + " 是否配置path路由",
            "警告",
            {
              confirmButtonText: "OK",
              cancelButtonText: "Cancel",
              type: "warning"
            },
            appContext
          )
        }
      })
      groupNode.appendChild(childDomNode)
    }
  } else {
    curNode.classList.add("childNode")
    return curNode
  }

  return groupNode
}

onMounted(() => {
  let count = props.data.length
  let treeMountNode = document.getElementById("foldtree")

  for (let i = 0; i < count; i++) {
    let domNode = createTreeNode(props.data[i])
    domNode.classList.add("center-container")
    treeMountNode.appendChild(domNode)
    refreshToolNode(props.data[i])
  }
})
</script>

<style lang="scss" scoped>
#foldtree {
  margin-top: 20px;
  --item-height: 67px;
}
:deep(.center-container) {
  position: relative;
  margin-left: calc(50% - 162px / 2);
  text-align: center;
  // transition: height 1s ease;
}

:deep(.parentNode) {
  cursor: pointer;
  height: var(--item-height);
  line-height: var(--item-height);
  width: 162px;
  background: url("@/assets/images/leftTree/u17-light.svg");
  &:hover {
    background: url("@/assets/images/leftTree/u17_mouseOver.svg");
  }
}

:deep(.childNode) {
  cursor: pointer;
  height: var(--item-height);
  line-height: var(--item-height);
  width: 162px;
  background: url("@/assets/images/leftTree/u15-dark.svg");
  &:hover {
    background: url("@/assets/images/leftTree/u15_mouseOver.svg");
  }
}
:deep(.highlight) {
  background: url("@/assets/images/leftTree/u15_mouseOver.svg");
}
</style>
