/*
 * @Author: Lincong-pro
 * @Date: 2023-08-23 20:06:23
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-08-24 11:28:51
 * @FilePath: \daduhe-sfc\src\components\LayerControl\LayerManager.ts
 * @Description: 图层管理器 - 控制控件树状态 + 真正的图层
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */
import { DTScopeEngine } from "@/utils/Common/Viewer"
import { LayerUI } from "./LayerUI"

export default class LayerManager {
  /**
   * @description: 透明单例
   * @return {LayerManager}
   */
  constructor() {
    if (typeof LayerManager.instance == "undefined") {
      // 初始化部分
      this.layerUI = new LayerUI()
      LayerManager.instance = this
    }
    return LayerManager.instance
  }

  /**
   * @description: 控制图层显示
   * @param {array} controlLayers
   * @return {void}
   */
  setLayerVisible(...controlLayers: string[]): void {
    controlLayers.forEach((layer) => {
      //@ts-ignore
      let checkbox: HTMLInputElement = this.layerUI.getCheckItemByName(layer)
      checkbox.checked = true
      const changeEvent = new Event("change", {
        bubbles: false,
        cancelable: true
      })
      //update ....
      checkbox.dispatchEvent(changeEvent)
    })
  }

  /**
   * @description: 控制图层隐藏
   * @param {array} controlLayers
   * @return {void}
   */
  setLayerHidden(...controlLayers: string[]): void {
    controlLayers.forEach((layer) => {
      //@ts-ignore
      let checkbox: HTMLInputElement = this.layerUI.getCheckItemByName(layer)
      checkbox.checked = false
      const changeEvent = new Event("change", {
        bubbles: false,
        cancelable: true
      })
      //update ....
      checkbox.dispatchEvent(changeEvent)
    })
  }
  static instance: undefined | LayerManager = undefined
  layerUI: LayerUI | undefined = undefined
}
