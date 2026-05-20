/*
 * @Author: Lincong-pro
 * @Date: 2023-08-27 16:53:59
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-08-29 19:00:06
 * @FilePath: \daduhe-sfc\src\components\LeftPanel\components\filterB3dmMonitor.ts
 * @Description: 根据json信息进行分类处理，返回分类后的结果
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */
import B3dmMonitor from "./b3dmMonitor" // @ts-ignore
import progressInfo from "./progressInfo.json"
import { Color, Cesium3DTileFeature } from "Cesium"

export enum HighlightColor { // @ts-ignore
  UnderConstruct = new Color(0.0, 127 / 255, 0.0, 0.6), // @ts-ignore
  Finish = new Color(1.0, 1.0, 1.0, 1.0), // @ts-ignore
  Hidden = new Color(1.0, 1.0, 1.0, 0.2), // @ts-ignore
  Warning = new Color(1.0, 0.0, 0.0, 1.0), // @ts-ignore
  Predict = new Color(0, 198 / 255, 247 / 255, 0.6), //@ts-ignore
  PreFinish = UnderConstruct
}

enum DebugMode {
  Debug, // 输出调试信息
  Info // 不输出调试信息
}

export default abstract class ClassifyB3dmMonitor extends B3dmMonitor {
  /**
   * @description: 初始化对应的Layer
   * @param {string} layer 需要控制的图层
   * @return {void}
   */
  constructor(layer: string) {
    super(layer)
  }
  //! 父类的要求子类实现的接口函数 ///////////////////////////////////////////
  /**
   * @description: 用于和b3dm交互的控件数据更新
   * @return {void}
   */
  abstract featureInfoSetCallback()

  /**
   * @description: 用于和b3dm交互的控件隐藏
   * @return {void}ui
   */
  abstract vueHiddenOperation()

  /**
   * @description: 设置计算停止的日期
   * @param {Date} dealine
   * @return {void}
   */
  setDeadline(dealine: Date) {
    this.underConstructSplitter = dealine
  }

  /**
   * @description: 提取 Feature 并拼装成想要的格式
   * @return {void}
   */
  public extractFeature() {
    // console.log(tiles[0].content._batchTable._properties.unique_id)
    // tiles[0].content._model.show = false

    // extract feature and hidden it
    for (let i = 0; i < this.tiles.length; i++) {
      // console.log(tiles[i].content._batchTable.featuresLength)
      for (let j = 0; j < this.tiles[i].content.featuresLength; ++j) {
        let feature = this.tiles[i].content.getFeature(j)
        this.features.push({
          unique_id: this.tiles[i].content._batchTable._properties.unique_id[j],
          feature: feature
        })
        feature.color = HighlightColor.Hidden // 透明状态即为隐藏
      }
    }

    for (let i = 0; i < this.features.length; ++i) {
      let unique_id = this.features[i].unique_id
      // matching to the corresponding json item
      let matching_item = undefined
      for (let j = 0; j < progressInfo.data.length; ++j) {
        let item = progressInfo.data[j]
        if (
          typeof item["unique_id"] != "undefined" &&
          item["unique_id"] == unique_id
        ) {
          matching_item = item
          break
        }
      }

      if (typeof matching_item != "undefined") {
        let date = new Date(matching_item["实际完工时间"])
        let underDate = new Date(matching_item["实际开工"])
        let predictDate = new Date(matching_item["推演完工"])
        let isDateValid =
          !Number.isNaN(date.getDate()) && date <= this.underConstructSplitter // 完工 && 完工小于指定校核时间
        let isUnderDateValid =
          !Number.isNaN(underDate.getDate()) &&
          underDate <= this.underConstructSplitter //开工 && 开工小于校核时间

        let integrateItem = {
          unique_id: matching_item["unique_id"],
          date: date, //@ts-ignore
          feature: this.features[i],
          underDate: underDate,
          predictDate: predictDate
        }

        if (isUnderDateValid && isDateValid) {
          //@ts-ignore
          this.finishFilter.push(integrateItem)
          continue
        }

        if (!isUnderDateValid) {
          //@ts-ignore
          this.notConstructedFilter.push(integrateItem)
          continue
        }
        //@ts-ignore
        this.underConstructFilter.push(integrateItem)
      } else {
        // not care about
        this.notControlFilter.push({
          unique_id: "",
          date: new Date(""), //@ts-ignore
          feature: this.features[i],
          underDate: new Date(""),
          predictDate: new Date("")
        })
      }
    }

    if (this.debugMode == DebugMode.Debug) {
      console.log("在修:", this.underConstructFilter.length) // 一点有不存在的，不进行模拟
      console.log("完工", this.finishFilter.length)
      console.log("未开工", this.notConstructedFilter.length)
    }
  }

  /**
   * 计算当前月距离开始月的间隔
   * @param endDate 待计算日期
   * @param startDate 开始日期
   * @returns number
   */
  public getMonthCount(endDate: Date, startDate: Date) {
    return (
      (endDate.getFullYear() - startDate.getFullYear()) * 12 +
      endDate.getMonth() -
      startDate.getMonth()
    )
  }

  protected underConstructSplitter: Date = new Date("2023/7/31") // deadline[split date]
  protected debugMode = DebugMode.Debug

  // unique_id + date
  protected finishFilter = new Array<{
    unique_id: string
    feature: Cesium3DTileFeature
    date: Date // 完工日期
    underDate: Date // 开工日期
    predictDate: Date // 预测完工日期
  }>() // id -> date(排序准则)

  // underDate + date(Invalid)
  protected underConstructFilter = new Array<{
    unique_id: string
    feature: Cesium3DTileFeature
    date: Date // 完工日期
    underDate: Date // 开工日期
    predictDate: Date // 预测完工日期
  }>() // id -> date(排序准则)

  protected notConstructedFilter = new Array<{
    unique_id: string
    feature: Cesium3DTileFeature
    date: Date // 完工日期
    underDate: Date // 开工日期
    predictDate: Date // 预测完工日期
  }>()

  protected notControlFilter = new Array<{
    unique_id: string
    feature: Cesium3DTileFeature
    date: Date // 完工日期
    underDate: Date // 开工日期
    predictDate: Date // 预测完工日期
  }>()
}
