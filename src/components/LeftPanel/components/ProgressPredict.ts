import { ProgressSimulation, Mode } from "./ProgressSimulation"
import { HighlightColor } from "./filterB3dmMonitor"
import { Color } from "Cesium"

/**
 * @description: 显示的时间区间
 */
interface KeepInterval {
  start: Date
  end: Date
  feature: any
}

export class ProgressPredict extends ProgressSimulation {
  constructor(layer: string) {
    super(layer)
  }

  /**
   * @description: 根据开始日期进行feature排序
   * @return {void}
   */
  sort() {
    let preIndex, currentPredictDate, currentFeature
    for (let i = 1; i < this.finishFilter.length; ++i) {
      if (Number.isNaN(this.finishFilter[i].predictDate.getFullYear())) {
        console.log(this.finishFilter[i])
      }
      preIndex = i - 1
      currentFeature = this.finishFilter[i]
      currentPredictDate = this.finishFilter[i].predictDate // 当前日期
      while (
        preIndex >= 0 &&
        this.finishFilter[preIndex].predictDate > currentPredictDate
      ) {
        this.finishFilter[preIndex + 1] = this.finishFilter[preIndex]
        preIndex--
      }
      this.finishFilter[preIndex + 1] = currentFeature
    }
    //! verify results ///////////////////////
    // console.log("排序之后：")
    // for (let i = 1; i < this.finishFilter.length; ++i) {
    //   console.log(
    //     `过滤之后：${this.finishFilter[
    //       i
    //     ].underDate.getFullYear()}/${this.finishFilter[
    //       i
    //     ].underDate.getMonth()}/${this.finishFilter[i].date.getDate()}`
    //   )
    // }
  }
  hasIntersect = (interval1: KeepInterval, interval2: KeepInterval) => {
    let noIntersect = false
    // interval1 <-> interval2
    if (interval1.start <= interval2.start) {
      if (interval1.end <= interval2.start) {
        noIntersect = true // 不相交
      }
    } else {
      // interval2 <-> interval1
      if (interval2.end <= interval1.start) {
        noIntersect = true // 不相交
      }
    }
    return !noIntersect
  }

  resetSatus() {
    for (let i = 0; i < this.predict.length; ++i) {
      // console.log(this.predict[i].feature)
      this.predict[i].feature.feature.feature.color = HighlightColor.Finish
    }
    for (let i = 0; i < this.preFinish.length; ++i) {
      this.preFinish[i].feature.feature.feature.color = HighlightColor.Finish
    }
    for (let i = 0; i < this.postFinish.length; ++i) {
      this.postFinish[i].feature.feature.feature.color = HighlightColor.Finish
    }
  }

  /**
   * @description: 按照天为参数进行演进
   * @return {void}
   */
  showByDay() {
    //! 判断相交

    //! 操作时间
    const addDays = (date: Date, count: number): Date => {
      let dateCopy = new Date(date)
      dateCopy.setDate(dateCopy.getDate() + count)
      return dateCopy
    }

    let index = 0

    let timeStamp = new Date().getTime()
    console.time("Progress Simulation" + timeStamp)
    this.timerId = setInterval(() => {
      // 计算放入预测的个数
      let currentFeature = this.finishFilter[index]

      if (typeof currentFeature == "undefined") {
        console.log(index, this.finishFilter)
        // console.timeEnd("Progress Simulation" + timeStamp)
        clearInterval(this.timerId)
        return
      }
      if (index == this.finishFilter.length) {
        // console.timeEnd("Progress Simulation" + timeStamp)
        clearInterval(this.timerId)
      }

      let indexReserve = index
      //! 假设这个是最小的
      let startDate = addDays(currentFeature.predictDate, -14) // 左侧开始时间
      let initDeadline = currentFeature.predictDate // 右侧截止时间
      let currentInterval: KeepInterval = {
        start: startDate,
        end: initDeadline,
        feature: null
      } // initial interval struct

      //! filter pre status
      // 定义过滤条件
      // const filterCondition = (item) => {
      //   let interval = item
      //   let status = true
      //   if (!this.hasIntersect(interval, currentInterval)) {
      //     item.feature.feature.color = HighlightColor.Finish // restore
      //     status = false
      //   }
      //   return status
      // }

      this.resetSatus()
      // this.predict = this.predict.filter(filterCondition)
      // this.preFinish = this.preFinish.filter(filterCondition)
      // this.postFinish = this.postFinish.filter(filterCondition)

      //! fiter frame data
      while (addDays(currentFeature.predictDate, -14) < initDeadline) {
        if (currentFeature.date < currentFeature.predictDate) {
          // judge whether the feature is in collection already

          this.predict.push({
            start: startDate,
            end: currentFeature.date,
            feature: currentFeature
          }) // 蓝色
          this.preFinish.push({
            start: currentFeature.date,
            end: currentFeature.predictDate,
            feature: currentFeature
          }) // 绿色
        } else if (currentFeature.date > currentFeature.predictDate) {
          this.predict.push({
            start: startDate,
            end: currentFeature.predictDate,
            feature: currentFeature
          }) // 蓝色
          this.postFinish.push({
            start: currentFeature.predictDate,
            end: currentFeature.date,
            feature: currentFeature
          }) // 黄色
        } else {
          this.normalFinish.push(currentFeature) // 白色
        }

        index++
        if (index == this.finishFilter.length) {
          break
        }
        currentFeature = this.finishFilter[index]
      }

      //! render
      for (let i = 0; i < this.normalFinish.length; ++i) {
        let interval = this.normalFinish[i]
        if (this.hasIntersect(interval, currentInterval)) {
          this.normalFinish[i].feature.feature.color = HighlightColor.Finish
        }
      }
      //! free predict abundant memory
      this.normalFinish = []

      for (let i = 0; i < this.predict.length; ++i) {
        let interval = this.predict[i]
        if (this.hasIntersect(interval, currentInterval)) {
          // console.log(this.predict[i].feature)
          this.predict[i].feature.feature.feature.color = HighlightColor.Predict
        }
      }

      for (let i = 0; i < this.preFinish.length; ++i) {
        let interval = this.preFinish[i]
        if (this.hasIntersect(interval, currentInterval)) {
          this.preFinish[i].feature.feature.feature.color =
            HighlightColor.PreFinish
        }
      }

      for (let i = 0; i < this.postFinish.length; ++i) {
        let interval = this.postFinish[i]
        if (this.hasIntersect(interval, currentInterval)) {
          this.postFinish[i].feature.feature.feature.color =
            HighlightColor.Warning
        }
      }

      index = indexReserve + 1

      let percent = ((index * 100) / this.finishFilter.length).toFixed(2)
      // if (index == 10) {
      //   clearInterval(this.timerId)
      // }
      // let monthNumber = this.getMonthCount(this.)
      // this.updateMessage(percent + "%")
      //@ts-ignore
      this.updateMessage(percent, currentFeature.predictDate.format())
    }, 100)
  }

  generateFrameByMonth(): void {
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
      if (b3dm.predictDate < minDate) {
        minDate = b3dm.predictDate
      }
      if (b3dm.predictDate > maxDate) {
        maxDate = b3dm.predictDate
      }
    }

    this.minDate = minDate

    let monthCount = this.getMonthCount(maxDate, minDate) + 1
    this.predictGroups = new Array(monthCount) // [[3月],[4月],[5月]...]
    this.monthGroups = new Array(monthCount) // [[3月],[4月],[5月]...]

    for (let i = 0; i < this.predictGroups.length; i++) {
      this.predictGroups[i] = [] // initialize the array with empty group
      this.monthGroups[i] = []
    }

    for (let i = 0; i < this.finishFilter.length; i++) {
      let b3dm = this.finishFilter[i]

      // 4月份开工 7月份完工 10月份预测，4-6绿色 7白色 8 9 10 蓝色
      // 4月份开工 7月份预测 10月份完工，4-6绿色 7蓝色 8 9 红色【超出预期】10 白色
      // 未开工 10月份预测，到10月之前一直为蓝色

      // b3dm归属的月份【线段平铺的思想】
      // const isUnStart = Number.isNaN(b3dm.underDate.getDate())
      // // situation 3
      // if (isUnStart) {
      //   let insertPoint = 0
      //   let endPoint = getMonthCount(b3dm.predictDate, minDate)
      //   // 蓝色
      //   for (let j = 0; j <= endPoint - insertPoint; j++) {
      //     this.predictGroups[insertPoint + j].push(b3dm)
      //   }
      // } else {
      //   // judge which slot it belongs to
      //   let insertPoint = getMonthCount(b3dm.underDate, minDate)
      //   let endPoint = getMonthCount(b3dm.predictDate, minDate)
      //   // situation 1 提前完工
      //   const isUnFinished = Number.isNaN(b3dm.date.getDate())
      //   if (!isUnFinished) {
      //     // stage1 green to white
      //   } else {
      //   }
      //   // console.log("finished:", !isFinished)
      //   // situation 2 到期未完工
      // }
      let predictPoint = this.getMonthCount(b3dm.predictDate, minDate)
      this.predictGroups[predictPoint - 1].push(b3dm)
      //! 计算b3dm属于哪一个房间,这个只需要插入一个槽位即可
      if (!Number.isNaN(b3dm.date.getDate())) {
        let endPoint = this.getMonthCount(b3dm.date, minDate) // 完成日期只是一个点
        this.monthGroups[endPoint].push(b3dm)
      }
    }
  }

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
    // 高亮显示正处于施工中的

    const highlight = (groupId: number, color: Color) => {
      for (let i = 0; i < this.predictGroups[groupId].length; i++) {
        const b3dm = this.predictGroups[groupId][i]
        // b3dm.feature.feature.show = true

        b3dm.feature.feature.color = color
      }
    }

    //@ts-ignore
    highlight(index, HighlightColor.Predict)
  }

  frameShow(): void {
    // control show
    let index = 0

    let timeStamp = new Date().getTime()
    console.time("Progress Simulation" + timeStamp)
    this.timerId = setInterval(() => {
      this.showFrame(index)
      ++index
      let percent = ((index * 100) / this.monthGroups.length).toFixed(2)
      // let monthNumber = this.getMonthCount(this.)

      this.updateMessage(percent + "%")
      if (index == this.monthGroups.length) {
        console.timeEnd("Progress Simulation" + timeStamp)
        clearInterval(this.timerId)
      }
    }, 800)
  }

  /**
   * 覆盖父类的函数
   * @param mode 模式（现在只提供一种）
   */
  public simulation(mode: Mode) {
    if (!this.isInit) {
      this.extractFeature()
    }
    switch (mode) {
      case Mode.Day: {
        if (!this.isInit) {
          this.sort()
        }
        // extract feature and hidden it
        for (let i = 0; i < this.features.length; i++) {
          let feature = this.features[i].feature // @ts-ignore
          feature.color = HighlightColor.Hidden // 透明状态即为隐藏
        }

        this.showByDay()
        break
      }
      case Mode.Month: {
        debugger
        super.sort()
        // this.generateFrameByMonth()
        // this.frameShow()
        break
      }
    }
    this.isInit = true
  }

  //! 月推演使用
  protected predictGroups = [] //月推演使用

  //! 日推演使用
  protected predict: KeepInterval[] = [] // 浅蓝色 -> fed to other three situation

  protected preFinish: KeepInterval[] = [] // 超前完成 - 红色 - 预警信息
  protected postFinish: KeepInterval[] = [] // 滞后完成 - 绿色
  protected normalFinish = [] // 正常完成的颜色

  private isInit = false
}
