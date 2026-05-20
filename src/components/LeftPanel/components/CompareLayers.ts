/*
 * @Author: WouRaoyu
 * @Date: 2021-05-05 15:46:57
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-06-28 12:28:02
 * @Description: file content
 * @FilePath: \tky-sfc\src\components\LeftPanel\components\CompareLayers.ts
 * @Copyright (c) : 2021 VrLab
 */

import {
  defined, //@ts-ignore
  DTViewerSpliter, //@ts-ignore
  DT3DTilesTransformer, //@ts-ignore
  ImagerySplitDirection
} from "Cesium"

import { DTScopeEngine } from "@/utils/Common/Viewer"

/**
 * @description: digital twin types
 * @return {*}
 */
export enum CompareMode {
  SplitV1 = "split",
  SplitV2 = "split_",
  SplitV3 = "split__",
  Default = ""
}

export class CompareLayers {
  constructor(options) {
    if (defined(CompareLayers.instance)) {
      return CompareLayers.instance
    }
    CompareLayers.instance = this
    this.layerNew = undefined
    this.layerOld = undefined
    this.splitter = undefined
  }

  recover() {
    if (this.splitter) {
      this.splitter = this.splitter.destroy()
      DTScopeEngine.viewer.DTScene.imageLayers.values[0].featureSet.splitDirection =
        ImagerySplitDirection.NONE
    }
    DT3DTilesTransformer(this.layerOld, 0, 0, 0)
    DT3DTilesTransformer(this.layerNew, 0, 0, 0) //@ts-ignore
    this.layerNew.dtAEM.dtTilesSpliter.isActive = false //@ts-ignore
    this.layerOld.dtAEM.dtTilesSpliter.isActive = false
  }

  destroy() {
    DTScopeEngine.viewer.DTScene.imageLayers.values[0].featureSet.splitDirection =
      ImagerySplitDirection.NONE
    DT3DTilesTransformer(this.layerOld, 0, 0, 0)
    DT3DTilesTransformer(this.layerNew, 0, 0, 0) //@ts-ignore
    this.layerNew.dtAEM.dtTilesSpliter.isActive = false //@ts-ignore
    this.layerOld.dtAEM.dtTilesSpliter.isActive = false
  }
  /**
   * @description: 初始化图层-开启 ---> 后续做一个图层控制器
   * @param {string} label_new
   * @param {string} label_old
   * @return {void}
   */
  initLayers(label_new, label_old) {
    DTScopeEngine.viewer.DTScene.layers.forEach((layers) => {
      layers.values.forEach((layer) => {
        if (layer._label == label_new) {
          this.layerNew = layer
        } else if (layer._label == label_old) {
          this.layerOld = layer
        }
      })
    })
  }
  /**
   * @description: 采用默认的方法进行卷帘
   */
  compare() {
    //@ts-ignore
    this.layerOld.dtAEM.dtTilesSpliter.isActive = true //@ts-ignore
    this.layerNew.dtAEM.dtTilesSpliter.isActive = true

    //激活分栏
    if (typeof this.splitter == "undefined") {
      this.splitter = new DTViewerSpliter({
        viewer: DTScopeEngine.viewer
      })
      this.splitter.onDragEvent.addEventListener((rate) => {
        //@ts-ignore
        this.layerOld.dtAEM.dtTilesSpliter.slideX = -rate //@ts-ignore
        this.layerNew.dtAEM.dtTilesSpliter.slideX = rate
      }) //@ts-ignore
      this.layerOld.dtAEM.dtTilesSpliter.slideX = -this.splitter.currentRate //@ts-ignore
      this.layerNew.dtAEM.dtTilesSpliter.slideX = this.splitter.currentRate //@ts-ignore
      this.layerOld.dtAEM.dtTilesSpliter.slideY = 1.0 //@ts-ignore
      this.layerNew.dtAEM.dtTilesSpliter.slideY = 1.0
    }
  }

  compare_with_2viewer__() {
    //@ts-ignore
    this.layerOld.dtAEM.dtTilesSpliter.isActive = true //@ts-ignore
    this.layerNew.dtAEM.dtTilesSpliter.isActive = true //@ts-ignore
    this.layerOld.dtAEM.dtTilesSpliter.slideY = 0.35 //@ts-ignore
    this.layerNew.dtAEM.dtTilesSpliter.slideY = -0.35 //@ts-ignore
    this.layerOld.dtAEM.dtTilesSpliter.slideX = -0.3 //@ts-ignore
    this.layerNew.dtAEM.dtTilesSpliter.slideX = -0.3
  }

  compare_with_2viewer() {
    DT3DTilesTransformer(this.layerOld, 0, 0, 6)
    DT3DTilesTransformer(this.layerNew, 0, 0, -10)
    //@ts-ignore
    this.layerOld.dtAEM.dtTilesSpliter.isActive = true //@ts-ignore
    this.layerNew.dtAEM.dtTilesSpliter.isActive = true

    // 激活分栏
    if (typeof this.splitter == "undefined") {
      this.splitter = new DTViewerSpliter({
        viewer: DTScopeEngine.viewer
      })
      this.splitter.onDragEvent.addEventListener((rate) => {
        //@ts-ignore
        this.layerOld.dtAEM.dtTilesSpliter.slideX = -rate //@ts-ignore
        this.layerNew.dtAEM.dtTilesSpliter.slideX = -rate
      }) //@ts-ignore
      this.layerOld.dtAEM.dtTilesSpliter.slideX = -this.splitter.currentRate //@ts-ignore
      this.layerNew.dtAEM.dtTilesSpliter.slideX = -this.splitter.currentRate //@ts-ignore
      this.layerOld.dtAEM.dtTilesSpliter.slideY = 0.5 //@ts-ignore
      this.layerNew.dtAEM.dtTilesSpliter.slideY = -0.5
    }
  }

  compare_with_2viewer_() {
    DT3DTilesTransformer(this.layerOld, 0, 0, 15) //@ts-ignore
    this.layerOld.dtAEM.dtTilesSpliter.isActive = true //@ts-ignore
    this.layerNew.dtAEM.dtTilesSpliter.isActive = true //@ts-ignore
    this.layerOld.dtAEM.dtTilesSpliter.slideY = 0.35 //@ts-ignore
    this.layerNew.dtAEM.dtTilesSpliter.slideY = -0.35
  }

  public static instance: CompareLayers
  public layerNew: string // 新图层
  public layerOld: string // 旧图层
  public splitter: any
}
