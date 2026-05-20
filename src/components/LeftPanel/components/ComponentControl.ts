/*
 * @Author: Lincong-pro
 * @Date: 2023-07-25 14:54:52
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-08-28 15:27:43
 * @FilePath: \daduhe-sfc\src\components\LeftPanel\components\ComponentControl.ts
 * @Description: 主要用于控制三百梯设计模型的各个部分显示（借助component.json）
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */
import { DTScopeEngine } from "@/utils/Common/Viewer"
import ClassifyB3dmMonitor, { HighlightColor } from "./filterB3dmMonitor" //@ts-ignore
import component from "./component.json"
import {
  //@ts-ignore
  DTTerrainTransparent
} from "Cesium"

export default class ComponentControl extends ClassifyB3dmMonitor {
  /**
   * @description: 初始化对应的Layer
   * @param {string} layer 需要控制的图层
   * @return {void}
   */
  constructor(layer: string) {
    super(layer)
  }

  activated() {
    super.activated()
    let dtScene = DTScopeEngine.viewer.DTScene
    dtScene.zoomToLayer(this.layerPrimitive)
    // 地形透明
    this.terrainTransparent = new DTTerrainTransparent({
      viewer: DTScopeEngine.viewer,
      alpha: 0.2
    })
    // control skyBox
    DTScopeEngine.viewer.scene.skyBox.show = false
  }

  deactivated() {
    super.deactivated()
    this.changeB3dmVisible(true) // 显示所有的b3dm + 颜色恢复
    //@ts-ignore
    this.terrainTransparent?.closeTerrainTransparent()
    delete this.terrainTransparent
    this.terrainTransparent = undefined
    // control skyBox
    DTScopeEngine.viewer.scene.skyBox.show = true
  }

  /**
   * @description: 保留给图层控制器的内容
   * @param {string} name
   * @param {boolean} status
   * @return {void}
   */
  contorlByName(name: string, status: boolean) {
    let down = ["墩身AID", "墩身BID", "墩身", "墩帽", "桩基", "承台"]
    // let up = ["连续梁", "简支梁"]
    let collection = []

    if (!this.isInit) {
      this.isInit = true

      //! extract features
      for (let i = 0; i < this.tiles.length; i++) {
        // console.log(tiles[i].content._batchTable.featuresLength)
        for (let j = 0; j < this.tiles[i].content.featuresLength; ++j) {
          let feature = this.tiles[i].content.getFeature(j)
          this.features.push({
            unique_id:
              this.tiles[i].content._batchTable._properties.unique_id[j],
            feature: feature
          })
        }
      }

      for (let k = 0; k < this.features.length; ++k) {
        let unique_id = this.features[k].unique_id
        let findCorrespondingFeature = false
        // hidden other layer components not recording into the layer
        for (let i = 0; i < component["down"].length; ++i) {
          let layer = component["down"][i]

          if (layer.indexOf(unique_id) > 0) {
            // this.features[k].feature.show = status
            findCorrespondingFeature = true
            break
          }
        }
        if (findCorrespondingFeature) {
          continue
        }
        for (let i = 0; i < component["up"].length; ++i) {
          let layer = component["up"][i]

          if (layer.indexOf(unique_id) > 0) {
            // this.features[k].feature.show = status
            findCorrespondingFeature = true
            break
          }
        }
        if (!findCorrespondingFeature) {
          this.features[k].feature.show = false
          this.hiddenFeatures.push(this.features[k].feature)
        }
      }
    }

    if (down.indexOf(name) > 0) {
      collection.push(component["down"][name])
      if (name.startsWith("墩身")) {
        collection.push(component["down"]["墩身AID"])
        collection.push(component["down"]["墩身BID"])
      }
    } else {
      collection.push(component["up"][name])
    }

    for (let k = 0; k < collection.length; ++k) {
      let layer = collection[k]
      for (let i = 0; i < this.tiles.length; i++) {
        for (let j = 0; j < this.tiles[i].content.featuresLength; ++j) {
          let feature = this.tiles[i].content.getFeature(j)
          let unique_id =
            this.tiles[i].content._batchTable._properties.unique_id[j]
          if (layer.indexOf(unique_id) > 0) {
            feature.show = status
          }
        }
      }
    }
  }
  /**
   * @description: 根据类别对b3dm进行图层控制
   * @param {Map<HighlightColor, boolean>} modes
   * @return {void}
   */
  controlByClass(modes: Map<HighlightColor, boolean>) {
    let color = undefined
    let features = []
    let status = false

    const updateStatus = () => {
      if (!status) {
        color = HighlightColor.Finish // 默认颜色
      }

      for (let i = 0; i < features.length; ++i) {
        let b3dm = features[i]
        b3dm.feature.feature.color = color
      }
    }

    color = HighlightColor.Finish
    features = this.finishFilter
    status = modes.get(HighlightColor.Finish)
    updateStatus() // update completion status

    color = HighlightColor.UnderConstruct
    features = this.underConstructFilter
    status = modes.get(HighlightColor.UnderConstruct)
    updateStatus() // update under construction status

    color = HighlightColor.Hidden
    features = this.notConstructedFilter
    status = modes.get(HighlightColor.Hidden)
    updateStatus() // update notConstructed status
  }

  //! 父类的要求子类实现的接口函数 ///////////////////////////////////////////
  featureInfoSetCallback(): void {
    //
  }

  vueHiddenOperation(): void {
    //
  }

  terrainTransparent: undefined //地形透明工具
  isInit = false

  hiddenFeatures = [] // 师兄未写unique_id
}
