/*
 * @Author: Lincong-pro
 * @Date: 2023-04-15 20:40:48
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-04-16 08:25:06
 * @FilePath: \geoproject2.0\src\utils\Common\Distance.ts
 * @Description: 对Cesium中两点之间距离计算的函数封装
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */
import {
  Cartesian3,
  EllipsoidGeodesic,
  Cartographic,
  sampleTerrainMostDetailed
} from "Cesium"
import { cartesian3ToCartographic } from "./Transform"
import { DTScopeEngine } from "./Viewer"

enum DistanceMode {
  Straight = 0, // 直线距离
  Surface = 1 // 地表距离
}

/**
 * @description:计算两点之间的距离
 * @param {DistanceMode} mode
 * @param {Cartesian3} start
 * @param {Cartesian3} end
 * @return {number}
 */
const computeDistance = (mode: DistanceMode, start, end) => {
  let res = 0
  switch (mode) {
    case DistanceMode.Straight: {
      res = Cartesian3.distance(start, end)
      break
    }
    case DistanceMode.Surface: {
      const startCartographic = cartesian3ToCartographic(start)
      const endCartographic = cartesian3ToCartographic(end)
      res = new EllipsoidGeodesic(startCartographic, endCartographic)
        .surfaceDistance
      break
    }
  }
  return res
}

/**
 * @description: 获取最高层级地形上的高度
 * @param {Cartographic} coors 大地坐标点【无高度】
 * @return {Array<Cartographic>} DEM上的坐标
 */
const getCarographicWithHeight = async (coors: Cartographic[]) => {
  let viewer = DTScopeEngine.viewer
  const data = await sampleTerrainMostDetailed(viewer.terrainProvider, coors)
  return data
}

export { DistanceMode, computeDistance, getCarographicWithHeight }
