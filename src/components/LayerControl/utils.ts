/*
 * @Author: Lincong-pro
 * @Date: 2023-06-26 12:43:51
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-07-25 15:27:27
 * @FilePath: \daduhe-sfc\src\components\LayerControl\utils.ts
 * @Description:
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */
import { DTScopeEngine } from "@/utils/Common/Viewer"
import { EllipsoidTerrainProvider, Primitive } from "Cesium"

/**
 * @description: 公司的图层类型
 */
export enum LayerType {
  DT3DTiles = 0,
  DTImagery = 1,
  CesiumIonTerrain = 2,
  CesiumB3DM = 3 // cesium 的 b3dm 瓦片
}

/**
 * @description: 树节点接口
 */
export interface TreeNode {
  id: number
  label: string
  children: Array<TreeNode> | null
  collapsed: boolean // 图层折叠
  visible: boolean // 图层是否可见
  type?: LayerType
  option?: object
  enableLayerClick?: boolean // 是否启用3DTiles数据的Click事件
}

/**
 * @description: 查找对应的图层
 * @param {string} name
 * @return {DTLayer|null}
 */
export function findLayer(name: string) {
  let dtScene = DTScopeEngine.viewer.DTScene
  let _layer = null
  dtScene.layers.forEach((layers) => {
    layers.values.forEach((layer) => {
      if (layer._label == name) {
        _layer = layer
      }
    })
  })
  return _layer
}

/**
 * @description: 地形状态管理器
 * @return {void}
 */
export const Terrain = {
  emptyTerrain: new EllipsoidTerrainProvider({}),
  terrainProvider: undefined
}

/**
 * @description: 主要用于控制点击图层
 */
const LayerCollection = {
  clickLayer: []
}

/**
 * @description: 使用闭包更改变量
 * @param {string} layerName 图层名
 * @param {string} collection 集合名称
 * @return {void}
 */
// export function addLayer(layerName: string, collection: string) {
//   LayerCollection[collection].push(layerName)
// }

/**
 * @description: 获取某个特定图层集合的名称
 * @param {string} collection
 * @return {Array<string>}
 */
// export function getLayerCollection(collection: string) {
//   return LayerCollection[collection]
// }
