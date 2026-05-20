/*
 * @Author: Lincong-pro
 * @Date: 2023-08-23 20:45:38
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-12-14 21:47:47
 * @FilePath: \Component\src\components\LayerControl\LayerUI.ts
 * @Description: 图层的UI控制类
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */
import { TreeNode, LayerType, Terrain } from "./utils"
import { DTScopeEngine } from "@/utils/Common/Viewer"
import { CesiumTerrainProvider } from "Cesium"

class DataStorage {
  constructor() {
    // DataStorage.id2check = new Map<number, HTMLElement>()
    // DataStorage.id2children = new Map<number, number[]>()
  }

  public static id2children: Map<number, number[]> = new Map<number, number[]>()

  public static id2check: Map<number, HTMLElement> = new Map<
    number,
    HTMLElement
  >()
  public static name2id: Map<string, number> = new Map<string, number>() //辅助check控制
}

/**
 * @description: 为原生的dom建立一个索引关系-存放的都是Id(类似于一个链表)
 */
export class DomTreeNode extends DataStorage {
  /**
   * @description: 获取当前有多少子节点处于status状态
   * @param {boolean} status
   * @return {number}
   */
  checkStatusCount(status: boolean) {
    let childrenIDs = DataStorage.id2children.get(this.nodeId)
    let count = 0
    for (let i = 0; i < childrenIDs.length; i++) {
      let checkNode = DataStorage.id2check.get(childrenIDs[i])
      //@ts-ignore
      if (checkNode.checked == status) {
        count += 1
      }
    }
    return count
  }
  /**
   * @description: 是否是根节点
   * @return {boolean}
   */
  isRoot() {
    return this.preNodeId == -1
  }

  //! ///////////////////////////////////////// control data
  public preNodeId: number // 前一个节点
  public nodeId: number
}

export class LayerUI extends DataStorage {
  constructor() {
    if (typeof LayerUI.instance == "undefined") {
      // initialize process...
      super()
      LayerUI.instance = this
    }
    return LayerUI.instance
  }

  setCheckItem(key: number, value: HTMLInputElement) {
    DataStorage.id2check.set(key, value)
  }

  getCheckItem(key: number) {
    return DataStorage.id2check.get(key)
  }

  setNameId(key: string, value: number) {
    DataStorage.name2id.set(key, value)
  }

  getCheckItemByName(key: string) {
    let id = DataStorage.name2id.get(key)
    return this.getCheckItem(id)
  }

  setDomItem(key: number, value: HTMLDivElement) {
    this.id2dom.set(key, value)
  }

  getDomItem(key: number) {
    return this.id2dom.get(key)
  }

  setChildrenIds(key: number, value: number[]) {
    DataStorage.id2children.set(key, value)
  }

  getChildrenIds(key: number) {
    return DataStorage.id2children.get(key)
  }

  setDomTreeNode(key: number, value: DomTreeNode) {
    this.domTreeNodes.set(key, value)
  }

  /**
   * @description: 初始化复选框操作
   * @param {TreeNode} node
   * @return {void}
   */
  refreshCheckBox(node: TreeNode) {
    // 最后一个层
    if (node.children == undefined) {
      let domNode = DataStorage.id2check.get(node.id)
      //@ts-ignore
      domNode.checked = node.visible
      if (node.type == undefined) {
        return // 无效图层
      }
      // 加载数据
      const callback = () => {
        let DTScene = DTScopeEngine.viewer.DTScene
        const option = {
          name: node.label,
          label: node.label,
          visible: node.visible
        }

        const layerOption = { ...option, ...node.option }
        switch (node.type) {
          case LayerType.DT3DTiles: {
            DTScene.createDT3DTilesLayer(layerOption)
            break
          }
          case LayerType.DTImagery: {
            DTScene.createImagerLayer(layerOption)
            break
          }
          case LayerType.CesiumIonTerrain: {
            //@ts-ignore
            Terrain.terrainProvider = new CesiumTerrainProvider(node.option)
            DTScopeEngine.viewer.terrainProvider = option.visible
              ? Terrain.terrainProvider
              : Terrain.emptyTerrain
            break
          }
          case LayerType.CesiumB3DM: {
            // if (typeof componentControl == "undefined") {
            //   setTimeout(() => {
            //     componentControl = new ComponentControl("三百梯设计模型")
            //     componentControl.activated()
            //   }, 2000)
            // }
            // break
          }
        }
      }

      DTScopeEngine.getViewer(callback)

      return
    }

    if (node.visible) {
      // 将底层所有图层选中
      this.updateCheckBoxTdown(node, true)
    } else {
      for (let i = 0; i < node.children.length; ++i) {
        this.refreshCheckBox(node.children[i])
      }
      let domNode = DataStorage.id2check.get(node.id)
      //@ts-ignore
      domNode.checked = node.visible
    }
  }

  /**
   * @description: 递归更新节点-主要是用于当前节点及其以下的同一状态更新
   * @param {TreeNode} node
   * @param {boolean} status
   * @return {void}
   */
  updateCheckBoxTdown(node: TreeNode, status: boolean) {
    // 最后一个层
    if (node.children == undefined) {
      let _domNode = DataStorage.id2check.get(node.id)
      //@ts-ignore
      if (_domNode.checked !== status) {
        //@ts-ignore
        _domNode.checked = status
        const changeEvent = new Event("change", {
          bubbles: false,
          cancelable: true
        })
        //update ....
        _domNode.dispatchEvent(changeEvent)
      }

      return
    }

    for (let i = 0; i < node.children.length; ++i) {
      this.updateCheckBoxTdown(node.children[i], status)
    }

    let domNode = DataStorage.id2check.get(node.id)
    //@ts-ignore
    domNode.checked = status
  }

  /**
   * @description: 向上更新状态
   * @param {number} nodeId 当前节点
   * @param {boolean} status 当前节点触发的更新状态
   * @return {void}
   */
  updateCheckBoxTup(nodeId: number, status: boolean) {
    let domNode = this.domTreeNodes.get(nodeId)
    // 递归停止的条件-当前节点是顶层节点
    if (domNode.isRoot()) {
      return
    }

    let parentNode = this.domTreeNodes.get(domNode.preNodeId)
    let count = parentNode.checkStatusCount(status)
    let childrenCount = DataStorage.id2children.get(parentNode.nodeId).length
    // 更新为同一状态 2->3满
    if (count == childrenCount) {
      // update parent node status
      let checkNode = DataStorage.id2check.get(parentNode.nodeId)
      //@ts-ignore
      checkNode.checked = status
      this.updateCheckBoxTup(parentNode.nodeId, status)
    } else {
      // 检测之前是否为反转的同一状态 3->2空
      // true false false -> true true(设置的) false -> parent为false
      // true true true -> true true false(设置的) -> parent为true
      let checkNode = DataStorage.id2check.get(parentNode.nodeId)
      let iCount = parentNode.checkStatusCount(!status)
      //@ts-ignore
      if (iCount == childrenCount - 1 && checkNode.checked == true) {
        //@ts-ignore
        checkNode.checked = status
        // 从上到小更新
        this.updateCheckBoxTup(parentNode.nodeId, status)
      }
    }
  }

  /**
   * @description: 初始化节点的状态->创建节点之后的操作
   * @param {TreeNode} node
   * @return {void}
   */
  refreshFolderNode(node: TreeNode) {
    // 一层
    if (node.children == undefined) {
      return
    }

    for (let i = 0; i < node.children.length; ++i) {
      // 倒数第三层-递归
      if (node.children[i].children != undefined) {
        this.refreshFolderNode(node.children[i])
      }
    }

    let childrenIDs = DataStorage.id2children.get(node.id)

    for (let i = 0; i < node.children.length; ++i) {
      let domNode = this.id2dom.get(childrenIDs[i])
      domNode.style.display = node.collapsed ? "none" : "block"
    }
  }

  /**
   * @description: 控制SWitch的显隐状态-只是一个标记
   * @param {TreeNode} node
   * @param {boolean} status
   * @return {void}
   */
  switchCollapsed(node: TreeNode, status: boolean) {
    // 图层折叠逻辑
    let childrenIDs = DataStorage.id2children.get(node.id)
    for (let id of childrenIDs) {
      let dom = this.id2dom.get(id)
      node.collapsed = status // update status
      if (node.collapsed) {
        dom.style.display = "none"
      } else {
        dom.style.display = "block"
      }
    }
  }

  //! ///////////////////////////////////////// control data
  private domTreeNodes = new Map<number, DomTreeNode>() // 存放前后节点的关系
  private id2dom = new Map<number, HTMLElement>() //

  static instance = undefined
}
