/*
 * @Author: Lincong-pro
 * @Date: 2023-04-22 12:57:44
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-08-24 14:22:05
 * @FilePath: \daduhe-sfc\src\utils\Common\Roaming.ts
 * @Description: 用于控制Roaming的效果 -> setTimeout控制 / animation控件控制
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */
import {
  // @ts-ignore
  Resource,
  defined,
  JulianDate,
  SampledPositionProperty,
  Cartographic,
  ClockRange,
  SampledProperty,
  Cartesian3,
  TimeIntervalCollection,
  TimeInterval
} from "Cesium"

import { computeDistance, DistanceMode } from "@/utils/Common/Distance"
import { cartographicToCartesian3 } from "./Transform"
import { DTScopeEngine } from "./Viewer"
import { enableCamera } from "@/utils/Common/CameraControl"

/**
 * @description: 根据url路径进行漫游
 */
function Roaming() {
  this._roamingTrackEntityId = undefined
  this._startTime = undefined // animation start point
}

/**
 * @description: 初始化FrameRoaming工具
 * @param {string} url {position: {longitude: 116.397428, latitude: 39.90923, height: 2000}, heading: 0, pitch: -90, roll: 0},id: id, name: name, describe: describe,uri: url}
 * @return {void}
 */
Roaming.prototype.load = function (url: string) {
  return Resource.fetchJson({ url }).then((track) => {
    let viewer = DTScopeEngine.viewer
    if (defined(track)) {
      let cartesians = [] // coordinate transformation
      let orientations = [] // matching with the cartesians
      track.data.forEach((item) => {
        let cartographic = Cartographic.fromDegrees(
          item.longitude,
          item.latitude,
          item.height
        )
        let orientation = new Cartesian3(item.heading, item.pitch, item.roll)
        orientations.push(orientation) // radian unit
        cartesians.push(cartographicToCartesian3(cartographic))
      })

      // let startTime = JulianDate.fromDate(new Date());
      let startTime = JulianDate.fromDate(new Date(2020, 10, 1, 4, 0, 0))
      this._startTime = startTime
      let duration = 20 // total animation time
      let stopTime = JulianDate.addSeconds(
        startTime,
        duration,
        new JulianDate()
      )
      viewer.clock.startTime = startTime.clone()
      viewer.clock.stopTime = stopTime.clone()
      viewer.clock.currentTime = startTime.clone()
      viewer.clock.clockRange = ClockRange.CLAMPED
      viewer.clock.multiplier = 1
      viewer.clock.shouldAnimate = false
      viewer.timeline.zoomTo(startTime, stopTime)

      // Position Sample
      let property = new SampledPositionProperty()
      // Orientation Sample
      let orientationProperty = new SampledProperty(Cartesian3)

      property.addSample(
        JulianDate.addSeconds(startTime, 0, new JulianDate()),
        cartesians[0]
      )

      // compute the distance
      let allLength = 0
      let distances = []
      for (let i = 1; i < cartesians.length; i++) {
        let distance = computeDistance(
          DistanceMode.Straight,
          cartesians[i - 1],
          cartesians[i]
        )
        allLength += distance
        distances.push(allLength)
      }
      // add sampled points
      property.addSample(
        JulianDate.addSeconds(startTime, 0, new JulianDate()),
        cartesians[0]
      )
      orientationProperty.addSample(
        JulianDate.addSeconds(startTime, 0, new JulianDate()),
        orientations[0]
      )
      for (let i = 1; i < cartesians.length; i++) {
        let proportion = distances[i - 1] / allLength
        let seconds = proportion * duration
        let time = JulianDate.addSeconds(startTime, seconds, new JulianDate())
        property.addSample(time, cartesians[i])
        orientationProperty.addSample(time, orientations[i])
      }

      // add entity
      let roamingTrackEntity = viewer.entities.add({
        availability: new TimeIntervalCollection([
          new TimeInterval({
            start: startTime,
            stop: stopTime
          })
        ]),
        position: property,
        orientation: orientationProperty
        // billboard: {
        //   show: true,
        //   image: markerPNG,
        //   scale: 0.5
        //   // heightReference: HeightReference.CLAMP_TO_GROUND,
        //   // verticalOrigin: VerticalOrigin.BOTTOM,
        // }
      })
      this._roamingTrackEntityId = roamingTrackEntity.id

      viewer.clock.onTick.addEventListener(this.cameraViewListener, this)
    }
  })
}

/**
 * @description: 执行漫游
 * @return {void}
 */
Roaming.prototype.start = function () {
  let viewer = DTScopeEngine.viewer
  // 下面的效果和onTick是一致的
  // let roamingTrackEntity = viewer.entities.getById(this._roamingTrackEntityId);
  // Keep the view centered.
  // viewer.trackedEntity = roamingTrackEntity;
  viewer.clock.startTime = this._startTime
  viewer.clock.shouldAnimate = true
}

/**
 * @description: 停止漫游
 * @return {void}
 */
Roaming.prototype.stop = function () {
  let viewer = DTScopeEngine.viewer
  viewer.clock.shouldAnimate = false
  viewer.clock.onTick.removeEventListener(this.cameraViewListener)
  // Enable camera default operations
  enableCamera()
  // restore time clock range
  viewer.clock.startTime = JulianDate.fromIso8601("2022-10-12")
  viewer.clock.stopTime = JulianDate.fromIso8601("2022-10-13")
  viewer.clock.currentTime = viewer.clock.startTime.clone() // set to the start point
}

/**
 * @description: 相机视角设置的Listener
 * @param {Object} tick Clock的tick事件
 * @return {void}
 */
Roaming.prototype.cameraViewListener = function (tick) {
  let viewer = DTScopeEngine.viewer
  if (!viewer.clock.shouldAnimate) {
    return
  }
  let trackEntity = viewer.entities.getById(this._roamingTrackEntityId)
  let position = trackEntity.position.getValue(tick.currentTime)
  let orientation = trackEntity.orientation.getValue(tick.currentTime)
  viewer.camera.setView({
    destination: position,
    orientation: {
      heading: orientation.x,
      pitch: orientation.y,
      roll: orientation.z
    }
  })
}

/**
 * @description: 暂停漫游操作
 * @return {void}
 */
Roaming.prototype.switchPause = function () {
  let viewer = DTScopeEngine.viewer
  viewer.clock.shouldAnimate = !viewer.clock.shouldAnimate
}

export default Roaming
