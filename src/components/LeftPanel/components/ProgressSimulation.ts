import ClassifyB3dmMonitor, { HighlightColor } from "./filterB3dmMonitor"
//@ts-ignore
import progressInfo from "./progressInfo.json"
import { DTScopeEngine } from "@/utils/Common/Viewer"
import {
  //@ts-ignore
  DTTerrainTransparent
} from "Cesium"

// 模拟的模式
export enum Mode {
  Day,
  Month
}

// 怎样排序日期数据
export enum SortData {
  FinishDate, //完工日期
  UnderDate //开工日期
}

/**
 * @description:
 * 1.先开启 Load 收集 b3dm
 * 2.飞到对应的位置，手动让其收集完所有的b3dm
 * 3.执行模拟
 */
export class ProgressSimulation extends ClassifyB3dmMonitor {
  /**
   * @description: 初始化对应的Layer
   * @param {string} layer 需要控制的图层
   * @return {void}
   */
  constructor(layer: string) {
    super(layer)
  }

  /**
   * @description: 用于动态更新Table
   * @param {any} activate
   * @param {any} deActivate
   * @return {void}
   */
  public setVueCalback(activate, deActivate) {
    this.cb = activate
    this.cbDeactivate = deActivate
  }

  public setMessageCallback(messageCallback) {
    this.updateMessage = messageCallback
  }

  /**
   * @description: 用于隐藏vue面板
   * @param {any} callback
   * @return {void}
   */
  public setHiddenVueCalback(callback) {
    this.cbDeactivate = callback
  }

  /**
   * @description: 算是一种装饰器模式吧，先开启收集，再飞过去
   * @return {void}
   */
  public activated(): void {
    super.activated()
    // 飞到对应的位置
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

  public deactivated(): void {
    clearInterval(this.timerId) // 暂停模拟
    super.deactivated()
    this.changeB3dmVisible(true) // 显示所有的b3dm + 颜色恢复

    // 关闭地形透明
    // alpha的实质是改变imagery的透明度
    this.terrainTransparent?.closeTerrainTransparent()
    // delete this.terrainTransparent
    this.terrainTransparent = undefined
    DTScopeEngine.viewer.scene.skyBox.show = true
  }

  /**
   * @description: 执行模拟
   * @param {Mode} mode
   * @return {void}
   */
  public simulation(mode: Mode) {
    this.extractFeature()
    switch (mode) {
      case Mode.Day: {
        this.sort()
        this.generateFrameByMonth()
        this.frameShow()
        // this.filterMonth()
        break
      }
      case Mode.Month: {
        this.generateFrameByMonth()
        break
      }
    }
  }

  /**
   * @description: 通过公司API改变透明度 0 - 100
   * @param {number} num
   * @return {void}
   */
  public changeTerrainTransparent(num) {
    let transparentDegree = (100 - num) / 100
    this.terrainTransparent.alpha = transparentDegree
  }

  //! 父类的要求子类实现的接口函数 ///////////////////////////////////////////
  featureInfoSetCallback(): void {
    // console.log(this.curFeatureInfo.value.descrip)
    let itemInfo = undefined
    for (let i = 0; i < progressInfo.data.length; i++) {
      const item = progressInfo.data[i]
      if (item["unique_id"] == this.featureInfoUniqueId) {
        itemInfo = item
        break
      }
    }
    const data = {
      //@ts-ignore
      IfcType: this.curFeatureInfo.value.type, //@ts-ignore
      name: this.curFeatureInfo.value.name, //@ts-ignore
      计划开工时间: itemInfo["计划开工时间"],
      计划完工时间: itemInfo["计划完工时间"],
      节段名称: itemInfo["节段名称"],
      所属结构: itemInfo["所属结构"],
      实际完工时间: itemInfo["实际完工时间"],
      实际开工: itemInfo["实际开工"],
      推演完工: itemInfo["推演完工"]
    }

    this.cb(data)
  }

  /**
   * @description: 相当于还是一个适配器的作用，eventBus
   * @return {void}
   */
  vueHiddenOperation(): void {
    this.cbDeactivate()
  }

  //! 辅助函数 ////////////////////////////////////////////////

  //! compute month count and compute every month finished component

  /**
   * @description: 按月产生帧数据
   * @return {void}
   */
  generateFrameByMonth() {
    //! compute the max and min date
    let minDate: Date = this.finishFilter[0].date
    let maxDate: Date = this.finishFilter[0].date

    for (let i = 1; i < this.finishFilter.length; i++) {
      const b3dm = this.finishFilter[i]
      // 更新施工的最大值的最小值
      if (b3dm.date < minDate) {
        minDate = b3dm.date
      }
      if (b3dm.date > maxDate) {
        maxDate = b3dm.date
      }
      // 以结束周期的更新最大值和最小值
      if (b3dm.underDate < minDate) {
        minDate = b3dm.underDate
      }
      if (b3dm.underDate > maxDate) {
        maxDate = b3dm.underDate
      }
    }

    this.minDate = minDate

    //! compute month count and compute every month finished component
    let monthCount = this.getMonthCount(maxDate, minDate) + 1
    this.underMonthGroups = new Array(monthCount) // [[3月],[4月],[5月]...]
    this.monthGroups = new Array(monthCount) // [[3月],[4月],[5月]...]

    for (let i = 0; i < this.underMonthGroups.length; i++) {
      this.underMonthGroups[i] = [] // initialize the array with empty group
      this.monthGroups[i] = []
    }

    for (let i = 0; i < this.finishFilter.length; i++) {
      let b3dm = this.finishFilter[i]
      // judge which slot it belongs to
      let insertPoint = this.getMonthCount(b3dm.underDate, minDate)
      let endPoint = this.getMonthCount(b3dm.date, minDate)

      // b3dm归属的月份【线段平铺的思想】
      for (let j = 0; j < endPoint - insertPoint; j++) {
        this.underMonthGroups[insertPoint + j].push(b3dm)
      }

      //! 计算b3dm属于哪一个房间,这个只需要插入一个槽位即可
      this.monthGroups[endPoint].push(b3dm)
    }

    // console.log(this.monthGroups)
    // console.log(this.underMonthGroups)
  }

  /**
   * @description: 将 b3dm 按照工期进行排序
   * @return {void}
   */
  sort() {
    // sort features
    let preIndex, currentDate, currentFeature
    for (let i = 1; i < this.finishFilter.length; ++i) {
      if (Number.isNaN(this.finishFilter[i].date.getFullYear())) {
        console.log(this.finishFilter[i])
      }
      preIndex = i - 1
      currentFeature = this.finishFilter[i]
      currentDate = this.finishFilter[i].date // 当前日期
      while (preIndex >= 0 && this.finishFilter[preIndex].date > currentDate) {
        this.finishFilter[preIndex + 1] = this.finishFilter[preIndex]
        preIndex--
      }
      this.finishFilter[preIndex + 1] = currentFeature
    }
  }

  /**
   * @description: 逐帧的进行显示
   * @return {void}
   */
  frameShow() {
    // control show
    let index = 0

    let timeStamp = new Date().getTime()
    console.time("Progress Simulation" + timeStamp)
    this.timerId = setInterval(() => {
      let monthCount = this.getMonthCount(
        this.finishFilter[index].date,
        this.minDate
      )

      ++index
      let percent = ((index * 100) / this.finishFilter.length).toFixed(2)
      let monthIndex = 0
      for (let i = 0; i < monthCount; i++) {
        monthIndex += this.monthGroups[i].length
      }

      monthIndex = index - monthIndex
      // 下个月的第一条记录
      if (monthIndex == 1) {
        this.highlightUnerConstructByDay(true) // restore render
      }
      this.underConstructHighlight.push(this.finishFilter[index - 1])
      this.highlightUnerConstructByDay() // render specified color
      this.updateMessage(
        monthCount,
        percent,
        monthIndex / this.monthGroups[monthCount].length,
        this.finishFilter[index - 1].date
      ) // 更新进度条

      if (index == this.finishFilter.length) {
        console.timeEnd("Progress Simulation" + timeStamp)
        clearInterval(this.timerId)
      }
    }, 100)
  }

  /**
   * @description: 按月进行显示
   * @return {void}
   */
  filterMonth() {
    // fitler by month
    this.monthGroups = []

    let startDate = this.finishFilter[0].date
    let curGroupMonth = startDate.getMonth()
    let curGroup = [this.finishFilter[0]]
    for (let i = 1; i < this.finishFilter.length; ++i) {
      let curB3dmDate = this.finishFilter[i].date
      if (curB3dmDate.getMonth() == curGroupMonth) {
        curGroup.push(this.finishFilter[i])
      } else {
        this.monthGroups.push(curGroup)
        curGroupMonth = this.finishFilter[i].date.getMonth()
        curGroup = [this.finishFilter[i]] // a new group
      }
    }
  }

  /**
   * @description: 高亮 index 下标的构件(按月进行highlight)
   * @param {number} index
   * @return {void}
   */
  highlightUnderConstruct(index) {
    // 高亮显示正处于施工中的

    const highlight = (groupId: number, color: HighlightColor) => {
      for (let i = 0; i < this.underMonthGroups[groupId].length; i++) {
        const b3dm = this.underMonthGroups[groupId][i]
        // b3dm.feature.feature.show = true
        b3dm.feature.feature.color = color
      }
    }

    if (typeof this.prefixUnderHighlight != "undefined") {
      highlight(this.prefixUnderHighlight, HighlightColor.Finish)
    }

    this.prefixUnderHighlight = index

    highlight(index, HighlightColor.UnderConstruct)
  }

  /**
   * @description: 日模拟使用
   * @param {boolean} isClearLastMonth
   * @return {void}
   */
  highlightUnerConstructByDay(isClearLastMonth = false) {
    if (isClearLastMonth) {
      for (let i = 0; i < this.underConstructHighlight.length; ++i) {
        const b3dm = this.underConstructHighlight[i]
        b3dm.feature.feature.color = HighlightColor.Finish
      }
      // empty underConstructHighlight records
      this.underConstructHighlight = []
    } else {
      const b3dm =
        this.underConstructHighlight[this.underConstructHighlight.length - 1]
      b3dm.feature.feature.color = HighlightColor.UnderConstruct
    }
  }

  /**
   * @description: 显示指定的帧(按月确定的帧【1月的模拟，我会将1月正在建设的显示出来】)
   * @param {number} index 0-28帧（当前）
   * @return {void}
   */
  showFrame(index: number) {
    for (let i = 0; i < this.monthGroups.length; i++) {
      // const element = array[i]
      if (i <= index) {
        const features = this.monthGroups[i]
        for (let j = 0; j < features.length; j++) {
          const b3dm = features[j]
          // b3dm.feature.feature.show = true // 开启之前的 feature
          b3dm.feature.feature.color = HighlightColor.Finish
        }
      } else {
        const features = this.monthGroups[i]
        for (let j = 0; j < features.length; j++) {
          const b3dm = features[j]
          b3dm.feature.feature.color = HighlightColor.Hidden // 透视之后的 feature
        }
      }
    }

    this.highlightUnderConstruct(index)
  }

  protected timerId: number | undefined = undefined
  protected monthGroups = []
  protected underMonthGroups = []
  private terrainTransparent = undefined
  private cb = undefined // 用于调用外界的vue组件函数作为回调函数
  private cbDeactivate = undefined // 隐藏vue的回调函数
  protected updateMessage = undefined // 更新进度信息

  protected prefixUnderHighlight: number | undefined = undefined // 前一个高亮【月模拟使用】

  protected minDate: Date // 起始年月

  private underConstructHighlight = [] // 日模拟使用
}
