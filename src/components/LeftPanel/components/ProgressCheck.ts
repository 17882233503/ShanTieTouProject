/*
 * @Author: Lincong-pro
 * @Date: 2023-07-24 16:03:51
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-08-28 14:27:43
 * @FilePath: \daduhe-sfc\src\components\LeftPanel\components\ProgressCheck.ts
 * @Description: 工程进度校核
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */
import ClassifyB3dmMonitor, { HighlightColor } from "./filterB3dmMonitor" //@ts-ignore
import progressInfo from "./progressInfo.json" //@ts-ignore
import progressModelSet from "./progressModelSet.json"
import { Color } from "Cesium"

/**
 * @description: 两个图层的基本控制类
 */
abstract class LayerBase extends ClassifyB3dmMonitor {
  constructor(layer: string) {
    super(layer)
  }

  public activated(): void {
    super.activated() // bind tile collection
  }

  public deactivated(): void {
    super.deactivated()

    // restore normal color
    for (let i = 0; i < this.tiles.length; i++) {
      for (let j = 0; j < this.tiles[i].content.featuresLength; ++j) {
        let feature = this.tiles[i].content.getFeature(j)
        let unique_id =
          this.tiles[i].content._batchTable._properties.unique_id[j]
        this.features.push({
          unique_id: unique_id,
          feature: feature
        })
        feature.color = new Color(1.0, 1.0, 1.0, 1.0)
      }
    }
    // return feature control logic to layer(不可惨杂feature控制逻辑在图层中)
  }

  /**
   * @description: 具体的校核逻辑
   * @return {void}
   */
  abstract changeColor()

  /**
   * @description: 如何根据之前的逻辑恢复场景
   * @return {void}
   */
  abstract restoreColor()

  /**
   * @description: 初始化和窗体的交互动作
   * @param  cb 点击时候的动作
   * @param cbDeactivate 取消窗体交互
   * @return {void}
   */
  public initActions(cb, cbDeactivate) {
    this.cb = cb
    this.cbDeactivate = cbDeactivate
  }

  //! 父类的要求子类实现的接口函数 ///////////////////////////////////////////
  abstract featureInfoSetCallback()

  /**
   * @description: 相当于还是一个适配器的作用，eventBus
   * @return {void}
   */
  vueHiddenOperation(): void {
    this.cbDeactivate()
  }

  cb = undefined // vue 回调函数->用于更改界面
  cbDeactivate = undefined // vue 回调函数->用于关闭界面
}

/**
 * @description: 进度校核
 * 仅仅监控一个图层
 */
class LeftCheck extends LayerBase {
  featureInfoSetCallback() {
    let itemInfo = undefined
    let featureInfoUniqueId: string | undefined = undefined

    featureInfoUniqueId = this.featureInfoUniqueId

    // search feature information - ONLY SHOW ONE LINE
    for (let i = 0; i < progressInfo.data.length; i++) {
      const item = progressInfo.data[i]
      if (item["unique_id"] == featureInfoUniqueId) {
        itemInfo = item
        break
      }
    }

    // 主要用于控制Vue信息的显示
    const data = {
      //@ts-ignore
      IfcType: this.curFeatureInfo.value.type, //@ts-ignore
      name: this.curFeatureInfo.value.name, //@ts-ignore
      计划开工时间: itemInfo["计划开工时间"],
      计划完工时间: itemInfo["计划完工时间"],
      节段名称: itemInfo["节段名称"],
      所属结构: itemInfo["所属结构"],
      实际完工时间: itemInfo["实际完工时间"],
      实际开工: itemInfo["实际开工"]
    }

    this.cb(0, data)
  }

  // /**
  //  * @description: 根据 id 高亮 feature
  //  * @param {string} id
  //  * @return {void}
  //  */
  // highlightFeatureById(id: string): void {
  //   if (typeof this.prelativeHighFeature.feature != "undefined") {
  //     this.prelativeHighFeature.feature.color = this.prelativeHighFeature.color // reset status
  //   }
  //   let layer = undefined
  //   if (this.layerType == LayerDirection.Left) {
  //     layer = ProgressCheck.components[1]
  //   } else {
  //     layer = ProgressCheck.components[0]
  //   }
  //   for (let i = 0; i < layer.tiles.length; i++) {
  //     for (let j = 0; j < layer.tiles[i].content.featuresLength; ++j) {
  //       let feature = layer.tiles[i].content.getFeature(j)
  //       let unique_id =
  //         layer.tiles[i].content._batchTable._properties.unique_id[j]
  //       if (unique_id == id) {
  //         // save prefeature status[reference to feature and color]
  //         this.prelativeHighFeature.feature = feature
  //         this.prelativeHighFeature.color = feature.color
  //         feature.color = new Color(1.0, 127 / 255, 0.0, 0.6)
  //       }
  //     }
  //   }
  // }
  // layerType: LayerDirection = undefined

  // prelativeHighFeature = { feature: undefined, color: undefined } // 前一个高亮的图层

  changeColor() {
    if (!this.isInit) {
      this.isInit = true
      this.setDeadline(new Date("2022/6/13"))
      this.extractFeature()
    }
    // set color
    this.notControlFilter.forEach((b3dm) => {
      // @ts-ignore
      b3dm.feature.feature.show = false
    })
    this.finishFilter.forEach((b3dm) => {
      //@ts-ignore
      b3dm.feature.feature.color = HighlightColor.Finish
    })

    this.notConstructedFilter.forEach((b3dm) => {
      //@ts-ignore
      b3dm.feature.feature.color = HighlightColor.Hidden
    })
    this.underConstructFilter.forEach((b3dm) => {
      //@ts-ignore
      b3dm.feature.feature.color = HighlightColor.UnderConstruct
    })
  }

  restoreColor() {
    // set color
    this.notControlFilter.forEach((b3dm) => {
      // @ts-ignore
      b3dm.feature.feature.show = true
    })
    this.notConstructedFilter.forEach((b3dm) => {
      //@ts-ignore
      b3dm.feature.feature.color = HighlightColor.Finish
    })
    this.underConstructFilter.forEach((b3dm) => {
      //@ts-ignore
      b3dm.feature.feature.color = HighlightColor.Finish
    })
  }

  isInit = false
}

class RightCheck extends LayerBase {
  /**
   * @description: 关系过滤，使用静态变量只存取一份
   * @return {void}
   */
  public filterRelation() {
    let itemArr = progressModelSet.data
    for (let i = 0; i < itemArr.length; i++) {
      let item = itemArr[i]
      this.lRMap.set(item.unique_id2, item.unique_id)
      this.rLMap.set(item.unique_id, item.unique_id2)
    }
  }

  featureInfoSetCallback() {
    let itemInfo = undefined
    let featureInfoUniqueId: string | undefined = undefined

    featureInfoUniqueId = this.rLMap.get(this.featureInfoUniqueId)

    // search feature information - ONLY SHOW ONE LINE
    for (let i = 0; i < progressInfo.data.length; i++) {
      const item = progressInfo.data[i]
      if (item["unique_id"] == featureInfoUniqueId) {
        itemInfo = item
        break
      }
    }

    // 主要用于控制Vue信息的显示
    const data = {
      //@ts-ignore
      IfcType: this.curFeatureInfo.value.type, //@ts-ignore
      name: this.curFeatureInfo.value.name, //@ts-ignore
      计划开工时间: itemInfo["计划开工时间"],
      计划完工时间: itemInfo["计划完工时间"],
      节段名称: itemInfo["节段名称"],
      所属结构: itemInfo["所属结构"],
      实际完工时间: itemInfo["实际完工时间"],
      实际开工: itemInfo["实际开工"]
    }
    this.cb(1, data) // slot 1
  }

  changeColor() {
    // left layer change color
    let itemArr = progressModelSet.data
    const uniqueIds = []
    const id2Color = new Map<string, string>()
    const id2Color1 = new Map<string, string>()
    for (let i = 0; i < itemArr.length; i++) {
      let item = itemArr[i]
      uniqueIds.push(item.unique_id2) //左侧图层需要显示的id
      id2Color.set(item.unique_id, item["校核结果"]) // 高亮逆向BIM模型
      // id2Color1.set(item.unique_id2, item["校核结果"]) // 高亮左侧BIM模型
    }
    // {
    //   let tiles = this.constructModel.tiles
    //   // extract feature and hidden it(透明控制)
    //   for (let i = 0; i < tiles.length; i++) {
    //     for (let j = 0; j < tiles[i].content.featuresLength; ++j) {
    //       let feature = tiles[i].content.getFeature(j)
    //       let unique_id = tiles[i].content._batchTable._properties.unique_id[j]
    //       this.constructModel.features.push({
    //         unique_id: unique_id,
    //         feature: feature
    //       })
    //       if (uniqueIds.indexOf(unique_id) > 0) {
    //         // feature.show = true
    //         feature.color = new Color(1.0, 1.0, 1.0, 1.0)
    //         if (id2Color1.get(unique_id) == "不一致") {
    //           feature.color = new Color(1.0, 0.0, 0.0, 1.0)
    //         }
    //       } else {
    //         feature.color = new Color(1.0, 1.0, 1.0, 0.2) // 透明状态即为隐藏
    //       }
    //     }
    //   }
    // }
    {
      let tiles = this.tiles
      // extract feature and hidden it(透明控制)
      for (let i = 0; i < tiles.length; i++) {
        for (let j = 0; j < tiles[i].content.featuresLength; ++j) {
          let feature = tiles[i].content.getFeature(j)
          let unique_id = tiles[i].content._batchTable._properties.unique_id[j]
          this.features.push({
            unique_id: unique_id,
            feature: feature
          })
          if (id2Color.get(unique_id) == "不一致") {
            feature.color = HighlightColor.Warning
            this.warningFilter.push(feature)
          }
        }
      }
    }
  }

  restoreColor() {
    this.warningFilter.forEach((b3dm) => {
      b3dm.feature.feature.color = HighlightColor.Finish
    })
  }

  warningFilter = []

  rLMap = new Map<string, string>()
  lRMap = new Map<string, string>() // 从左到右的映射
}

export default class SplitCompare {
  /**
   * @description: 施工进度模型 + 点云逆向建模模型
   * @param {string} leftLayer 施工信息模型（几何+位置校核）
   * @param {string} rightLayer 点云逆向建模（主要是让它一直显示）
   * @return {void}
   */
  constructor(leftLayer: string, rightLayer: string) {
    this.designModel = new LeftCheck(leftLayer)
    this.constructModel = new RightCheck(rightLayer)
    this.constructModel.filterRelation()
  }

  /**
   * @description: 一定是跳转之前进行绑定
   * @return {void}
   */
  activated() {
    this.constructModel.activated()
    this.designModel.activated()
  }

  /**
   * @description: 离开本页面取消对应的收集操作
   * @return {void}
   */
  deactivated() {
    this.constructModel.deactivated()
    this.designModel.deactivated()
  }

  /**
   * @description: 隐藏不相关的构件
   * @param {boolean} status
   * @return {void}
   */
  hiddenOtherGLB(status) {
    if (status) {
      this.designModel.changeColor()
      this.constructModel.changeColor()
    } else {
      this.designModel.restoreColor()
      this.constructModel.restoreColor()
    }
  }

  /**
   * @description: 为每一个图层的单机事件绑定回调函数
   * @param {Array} callback1
   * @param {Array} callback2
   * @return {void}
   */
  setVueCallback(callback1, callback2) {
    this.constructModel.initActions(callback1[0], callback1[1])
    this.designModel.initActions(callback2[0], callback2[1])
  }

  constructModel: RightCheck | undefined = undefined // 施工模型

  designModel: LeftCheck | undefined = undefined // 设计模型
}
