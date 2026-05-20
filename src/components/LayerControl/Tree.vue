<template>
  <el-scrollbar>
    <div id="layer-tree"></div>
  </el-scrollbar>
</template>

<script lang="ts" setup>
import { getCurrentInstance, onMounted } from "vue"
import { useStore } from "vuex"
import { DTScopeEngine } from "@/utils/Common/Viewer"

import { ElMessageBox } from "element-plus"
import { findLayer, TreeNode, LayerType, Terrain } from "./utils"
import { LayerUI, DomTreeNode } from "./LayerUI"

const props = defineProps<{ data: TreeNode }>()

const store = useStore()

const mapping = new Map<string, any>([
  ["连续梁", "lianxuliangID"],
  ["简支梁", "jianzhiliangID"],
  ["墩身", "dunshenID"],
  ["墩帽", "dunmaoID"],
  ["桩基", "zhuangjiID"],
  ["承台", "chengtaiID"],
  ["正常", "finish"],
  ["低风险", "underConstruct"],
  ["高风险", "notConstruct"]
])

const layerUI = new LayerUI() // 真正的图层控制器

/**
 * @description: 切换图层状态
 * @param {string} name
 * @param {boolean} status
 * @param {LayerType} type
 * @param {boolean} zoomToLayer 默认不缩放到图层
 * @return {void}
 */
function switchLayerStatus(
  name: string,
  status: boolean,
  type: LayerType,
  zoomToLayer: boolean = false
) {
  switch (type) {
    case LayerType.CesiumIonTerrain: {
      DTScopeEngine.viewer.terrainProvider = status
        ? Terrain.terrainProvider
        : Terrain.emptyTerrain
      break
    }
    case LayerType.DT3DTiles:
    case LayerType.DTImagery: {
      // 刷新图层开关
      let dtScene = DTScopeEngine.viewer.DTScene
      let dtLayer = findLayer(name)
      if (dtLayer == null || dtLayer == undefined) {
        ElMessageBox.confirm(
          "图层不存在",
          "警告",
          {
            confirmButtonText: "OK",
            cancelButtonText: "Cancel",
            type: "warning"
          },
          getCurrentInstance().appContext
        )
        return
      }
      dtScene.setLayerVisiability(dtLayer, status)
      if (zoomToLayer) {
        dtScene.zoomToLayer(dtLayer)
      }
      break
    }
    case LayerType.CesiumB3DM: {
      store.commit("ui_store/setComponentVisible", {
        name: mapping.get(name),
        status
      })
      break
    }
  }
}

/**
 * @description: 基于深度优先搜索建立树
 * @param {TreeNode} node
 * @param {number} parentId 用于建立关系
 * @param {boolean} isLastFile 用于判断是否需要贴svg背景图
 * @return {void}
 */
function createTreeNode(node: TreeNode, parentId: number, isLastFile: boolean) {
  let createdNode = document.createElement("div")
  let onelineContainer = document.createElement("div")

  // add the class according to the some condition【最后一个节点不绘制线条】
  if (
    !(node.children == null || typeof node.children == "undefined") &&
    node.children[0] != undefined &&
    !isLastFile
  ) {
    createdNode.classList.add("treeItemNormalStyle")
  }

  /////////////////////////// 创建checkbox并绑定事件 ///////////////////////////
  let inputNode = document.createElement("input")
  inputNode.setAttribute("type", "checkbox")
  layerUI.setCheckItem(node.id, inputNode)
  layerUI.setNameId(node.label, node.id)

  inputNode.addEventListener("change", () => {
    // 更新当前节点以下的节点
    layerUI.updateCheckBoxTdown(node, inputNode.checked)
    // 更新上层节点的状态信息
    layerUI.updateCheckBoxTup(node.id, inputNode.checked)
    // 刷新图层开关
    switchLayerStatus(node.label, inputNode.checked, node.type)
  })

  /////////////////////////// 取消事件冒泡 ///////////////////////////
  inputNode.addEventListener("click", (event) => {
    event.stopPropagation()
  })

  /////////////////////////// 创建节点并控制样式 ///////////////////////////
  let aNode = document.createElement("a")
  aNode.classList.add("common-folder")

  if (node.children != null && typeof node.children != "undefined") {
    let bNode = document.createElement("a")
    bNode.classList.add("folder-btn")
    let bNodeStyle = node.collapsed ? "folder-btn-close" : "folder-btn-open"
    bNode.classList.add(bNodeStyle)
    // bind event callback
    bNode.addEventListener("click", () => {
      node.collapsed = !node.collapsed
      if (node.collapsed) {
        bNode.classList.remove("folder-btn-open")
        bNode.classList.add("folder-btn-close")
      } else {
        bNode.classList.add("folder-btn-close")
        bNode.classList.remove("folder-btn-open")
      }
      layerUI.switchCollapsed(node, node.collapsed)
    })

    onelineContainer.appendChild(bNode)
    createdNode.classList.add("treeItemFolder")
  } else {
    inputNode.classList.add("input-check-offset") // 回偏移
    aNode.classList.add("common-file") // 设置文件图标
    createdNode.classList.add("treeItemFile")
    onelineContainer.addEventListener("click", () => {
      let checkNode = layerUI.getCheckItem(node.id)
      //@ts-ignore
      checkNode.checked = true
      switchLayerStatus(node.label, true, node.type, true)
    })
  }

  if (!isLastFile) {
    onelineContainer.classList.add("oneline") // 头部结点
  } else {
    onelineContainer.classList.add("lastOneLine")
    // 同时设置父节点的虚线格式
    createdNode.classList.add("treeItemFileLast")
  }

  let nodeLabel = document.createTextNode(node.label) // <div><input type="checkbox"/><a></a></div>
  aNode.appendChild(nodeLabel)

  onelineContainer.appendChild(inputNode)
  onelineContainer.appendChild(aNode)

  createdNode.appendChild(onelineContainer)

  /////////////////////////// 递归到最底层 ///////////////////////////
  if (node.children == null || typeof node.children == "undefined") {
    layerUI.setDomItem(node.id, createdNode)
    // ///////////// 含有BIM信息的图层 ////////////
    // if (
    //   typeof node.enableLayerClick != "undefined" &&
    //   node.enableLayerClick == true
    // ) {
    //   addLayer(node.label, "clickLayer") // 添加到全局的图层中
    // }

    return createdNode
  }

  /////////////////////////// 非最底层，持续递归 ///////////////////////////
  if (node.children.length != 0) {
    let childrenIds = []
    // 存放父节点
    let pDomTreeNode = new DomTreeNode()
    pDomTreeNode.preNodeId = parentId
    pDomTreeNode.nodeId = node.id

    layerUI.setDomTreeNode(pDomTreeNode.nodeId, pDomTreeNode)

    for (let i = 0; i < node.children.length; ++i) {
      let domTreeNode = new DomTreeNode() // 存放子节点
      domTreeNode.preNodeId = node.id
      domTreeNode.nodeId = node.children[i].id

      layerUI.setDomTreeNode(domTreeNode.nodeId, domTreeNode)

      let childNode: TreeNode = node.children[i]
      createdNode.appendChild(
        createTreeNode(childNode, node.id, node.children.length == i + 1)
      )
      childrenIds.push(childNode.id)
    }
    layerUI.setChildrenIds(node.id, childrenIds)
  }

  layerUI.setDomItem(node.id, createdNode)
  return createdNode
}

onMounted(() => {
  // create dom node
  const domNode = document.getElementById("layer-tree")
  //@ts-ignore
  let count = props.data.length
  let isLastFolder = false

  for (let i = 0; i < count; ++i) {
    let dataNode = props.data[i]
    if (count == i + 1) {
      isLastFolder = true
    }
    const createdNode = createTreeNode(dataNode, -1, isLastFolder)
    createdNode.classList.add("top-offset")
    domNode.appendChild(createdNode)
    layerUI.setDomItem(dataNode.id, createdNode)
  }

  // refresh dom status
  for (let i = 0; i < count; ++i) {
    layerUI.refreshFolderNode(props.data[i])
    layerUI.refreshCheckBox(props.data[i])
  }
})
</script>

<style lang="scss">
#layer-tree {
  width: 100%;
  margin-top: -7px;
  margin-bottom: 20px;
}

// 顶部的Item(folder部分)
.treeItemFolder {
  display: block;
  margin-left: 18px;
  white-space: nowrap; // 父标签设置不换行
}

// 底部的 treeItem（文件部分）
.treeItemFile {
  display: block;
  margin-left: 18px;
  white-space: nowrap; // 父标签设置不换行
  // background-color: red;
  background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAAYCAYAAAA7zJfaAAAAFUlEQVQIW2M8d+HSf0YGBgYGRrqyABKeKU0SV+t2AAAAAElFTkSuQmCC);
  background-position: 8px 0px;
  background-repeat: repeat-y;
}
// 最后一个不设置
.treeItemFileLast {
  background-image: none;
}

.oneline {
  border: none;
  padding: 5px 0;
  background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA0AAAAYCAYAAAAh8HdUAAAAN0lEQVQ4T2M8d+HSfyMDPUYGEgBJimHmMo7aBAmK0dCDJgl4ioClDGLo0dBDDz0SMu5o2oMFFgBXbEeI0XwYIwAAAABJRU5ErkJgggAA);
  background-position: 8px 4px;
  background-repeat: no-repeat;
  &:hover {
    background-color: #192832;
  }
}

.lastOneLine {
  padding: 4px 0;
  background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA0AAAANCAYAAABy6+R8AAAAKklEQVQoU2M8d+HSfyMDPUYGEgBJimHmMo7aBAmK0dCDJgl4ioClDGJoAGUZM32Z0U8tAAAAAElFTkSuQmCC);
  background-position: 8px 0px;
  background-repeat: no-repeat;
  &:hover {
    background-color: #192832;
  }
}
// 文件图标的样式
.fileIcon {
  background-image: url(data:image/svg+xml;charset=US-ASCII,%3Csvg%20version%3D%221.1%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%2032%2032%22%3E%3Cpath%20fill%3D%22%2366a0a9%22%20d%3D%22M28.681%207.159c-0.694-0.947-1.662-2.053-2.724-3.116s-2.169-2.030-3.116-2.724c-1.612-1.182-2.393-1.319-2.841-1.319h-15.5c-1.378%200-2.5%201.121-2.5%202.5v27c0%201.378%201.122%202.5%202.5%202.5h23c1.378%200%202.5-1.122%202.5-2.5v-19.5c0-0.448-0.137-1.23-1.319-2.841zM24.543%205.457c0.959%200.959%201.712%201.825%202.268%202.543h-4.811v-4.811c0.718%200.556%201.584%201.309%202.543%202.268zM28%2029.5c0%200.271-0.229%200.5-0.5%200.5h-23c-0.271%200-0.5-0.229-0.5-0.5v-27c0-0.271%200.229-0.5%200.5-0.5%200%200%2015.499-0%2015.5%200v7c0%200.552%200.448%201%201%201h7v19.5z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E);
}

input {
  cursor: pointer;
}

.treeItemNormalStyle {
  background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAAYCAYAAAA7zJfaAAAAFUlEQVQIW2M8d+HSf0YGBgYGRrqyABKeKU0SV+t2AAAAAElFTkSuQmCC);
  background-position: 8px 0px;
  background-repeat: repeat-y;
  padding-bottom: 5px;
}

// 第一个偏移量
.treeItemFirstStyle {
  background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAAMCAYAAACji9dXAAAAFUlEQVQIW2M8d+HSf0YGBgYGRpJZAJ2uFKcp4HfpAAAAAElFTkSuQmCC);
  background-position: 31px 13px;
  background-repeat: no-repeat;
}

.top-offset {
  margin-left: 7px;
}

// 第一个a标签
.folder-btn {
  height: 14px;
  width: 14px;
  margin-right: 5px;
  cursor: pointer;

  &::before {
    display: inline-block;
    height: 14px;
    width: 14px;
    content: "";

    background-color: #000;
    border-radius: 3px;
  }
}

.folder-btn-open {
  &::before {
    background-image: url(data:image/svg+xml;charset=US-ASCII,%3Csvg%20version%3D%221.1%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cpath%20fill%3D%22%23aaa%22%20d%3D%22M4%201h16q1.242%200%202.121%200.879t0.879%202.121v16q0%201.242-0.879%202.121t-2.121%200.879h-16q-1.242%200-2.121-0.879t-0.879-2.121v-16q0-1.242%200.879-2.121t2.121-0.879zM20%203h-16q-0.414%200-0.707%200.293t-0.293%200.707v16q0%200.414%200.293%200.707t0.707%200.293h16q0.414%200%200.707-0.293t0.293-0.707v-16q0-0.414-0.293-0.707t-0.707-0.293zM8%2011h8q0.414%200%200.707%200.293t0.293%200.707-0.293%200.707-0.707%200.293h-8q-0.414%200-0.707-0.293t-0.293-0.707%200.293-0.707%200.707-0.293z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E);
  }
}

.folder-btn-close {
  &::before {
    background-image: url(data:image/svg+xml;charset=US-ASCII,%3Csvg%20version%3D%221.1%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cpath%20fill%3D%22%23aaa%22%20d%3D%22M4%201h16q1.242%200%202.121%200.879t0.879%202.121v16q0%201.242-0.879%202.121t-2.121%200.879h-16q-1.242%200-2.121-0.879t-0.879-2.121v-16q0-1.242%200.879-2.121t2.121-0.879zM20%203h-16q-0.414%200-0.707%200.293t-0.293%200.707v16q0%200.414%200.293%200.707t0.707%200.293h16q0.414%200%200.707-0.293t0.293-0.707v-16q0-0.414-0.293-0.707t-0.707-0.293zM12%207q0.414%200%200.707%200.293t0.293%200.707v3h3q0.414%200%200.707%200.293t0.293%200.707-0.293%200.707-0.707%200.293h-3v3q0%200.414-0.293%200.707t-0.707%200.293-0.707-0.293-0.293-0.707v-3h-3q-0.414%200-0.707-0.293t-0.293-0.707%200.293-0.707%200.707-0.293h3v-3q0-0.414%200.293-0.707t0.707-0.293z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E);
  }
}

.input-check-offset {
  margin-left: 18px;
}

// 第二个 a 标签部分
.common-folder {
  margin-left: 5px;
  white-space: nowrap;
  overflow-x: auto;
  text-decoration: none;

  &:hover {
    text-decoration: none;
  }

  &::before {
    background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20version%3D%221.1%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%2032%2032%22%3E%3Cpath%20fill%3D%22%236a6a6a%22%20d%3D%22M14%204l4%204h14v22h-32v-26z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E");
    background-position: 0 0;
    background-repeat: no-repeat;
    content: "";
    display: inline-block;
    // margin-left: 10px;
    height: 14px;
    width: 14px;

    padding-right: 5px;
    // white-space: nowrap;
  }
}

.common-file {
  &::before {
    background-image: url(data:image/svg+xml;charset=US-ASCII,%3Csvg%20version%3D%221.1%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%2032%2032%22%3E%3Cpath%20fill%3D%22%2366a0a9%22%20d%3D%22M28.681%207.159c-0.694-0.947-1.662-2.053-2.724-3.116s-2.169-2.030-3.116-2.724c-1.612-1.182-2.393-1.319-2.841-1.319h-15.5c-1.378%200-2.5%201.121-2.5%202.5v27c0%201.378%201.122%202.5%202.5%202.5h23c1.378%200%202.5-1.122%202.5-2.5v-19.5c0-0.448-0.137-1.23-1.319-2.841zM24.543%205.457c0.959%200.959%201.712%201.825%202.268%202.543h-4.811v-4.811c0.718%200.556%201.584%201.309%202.543%202.268zM28%2029.5c0%200.271-0.229%200.5-0.5%200.5h-23c-0.271%200-0.5-0.229-0.5-0.5v-27c0-0.271%200.229-0.5%200.5-0.5%200%200%2015.499-0%2015.5%200v7c0%200.552%200.448%201%201%201h7v19.5z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E);
    content: "";
    display: inline-block;
    // margin-left: 10px;
    height: 14px;
    width: 14px;

    padding-right: 5px;
    // white-space: nowrap;
  }
}
</style>
