/*
 * @Author: Lincong-pro
 * @Date: 2023-06-26 15:54:09
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-08-24 11:32:28
 * @FilePath: \daduhe-sfc\src\components\LeftPanel\util.ts
 * @Description:
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */
import Roaming from "@/utils/Common/Roaming"
import LayerManager from "../LayerControl/LayerManager"

export type CallbackFunctionType = () => void

export interface FoldTreeNode {
  name: string
  id: number
  children?: Array<FoldTreeNode>
  collapsed?: boolean
  callback?: CallbackFunctionType
  cancelCB?: CallbackFunctionType // 停止漫游的逻辑
  path?: string
  query?: object // 查询参数
}

/**
 * @description: 实现漫游逻辑
 * @return {void}
 */
export function roaming() {
  this._roaming = new Roaming()
}

roaming.prototype.callback = function () {
  // 图层控制
  let layerManager = new LayerManager()
  layerManager.setLayerVisible("智能进度模型")
  layerManager.setLayerHidden("逆向建模模型", "三百梯设计模型", "全球地形")
  this._promise = this._roaming.load(
    "http://localhost:9999/viewPort/构件级漫游路径.json"
  )
  this._promise.then(() => {
    this._roaming.start()
  })
}

roaming.prototype.cancelCB = function () {
  let layerManager = new LayerManager()
  layerManager.setLayerHidden("智能进度模型")
  this._roaming.stop()
}

/**
 * @description: 进度模拟
 * @return {void}
 */
export function progressSimula() {
  // TODO
}

/**
 * @description: 计划模型
 * @return {void}
 */
export function planningModel() {
  // TODO
}

/**
 * @description: 智能模型
 * @return {void}
 */
export function smartModel() {
  // TODO
}

/**
 * @description: 进度对比
 * @return {void}
 */
export function progressComp() {
  // TODO
}

/**
 * @description: 推演分析
 * @return {void}
 */
export function deductionAnalysis() {
  // TODO
}
