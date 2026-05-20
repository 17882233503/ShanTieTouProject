/*
 * @Author: Lincong-pro
 * @Date: 2023-02-08 13:14:19
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-07-18 09:40:17
 * @FilePath: \tky-sfc\src\utils\CameraControl.js
 * @Description:
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */
import * as Cesium from "Cesium"

/**
 * @description: 获取屏幕中心点和相机可视区域 ViewPoint
 * @param {*} viewer
 * @return {*}
 */
export function getCameraViewPoint(viewer) {
  // 获取相机点经纬度
  var camera = viewer.scene.camera
  var scene = viewer.scene
  var ellipsoid = scene.globe.ellipsoid
  var position = camera.position

  var text = ""
  text =
    `"orientation":{
            "heading":` +
    camera.heading +
    `,
            "pitch":` +
    camera.pitch +
    `,
            "roll":` +
    camera.roll +
    `
          },
          "position":{
            "x": ` +
    position.x +
    `,
            "y":` +
    position.y +
    `,
            "z":` +
    position.z +
    `
          },`
  console.log(text)
  position = ellipsoid.cartesianToCartographic(position)
  var lon = (position.longitude * 180) / Math.PI
  var lat = (position.latitude * 180) / Math.PI
  var height = position.height
  var center = {
    longitude: lon,
    latitude: lat,
    height: height
  }
  // 计算可视区域
  var rectangle = camera.computeViewRectangle(ellipsoid, new Cesium.Rectangle())
  // 获取相机HPR
  var cameraHPR = {
    heading: camera.heading,
    pitch: camera.pitch,
    roll: camera.roll
  }
  var viewPoint = []
  viewPoint.push({
    Position: center,
    Rectangle: rectangle,
    Orientation: cameraHPR
  })
  return viewPoint[0]
}

/**
 * @description: 设置屏幕中心点和相机可视区域
 * @param {*} viewer
 * @param {*} viewPoint 视点
 * @param {*} duration 飞行时间
 * @return {Promise}
 */
export function SetCameraViewPoint(viewer, viewPoint, duration) {
  var lon = viewPoint.Position.longitude
  var lat = viewPoint.Position.latitude
  var hei = viewPoint.Position.height
  return new Promise((resolve, reject) => {
    viewer.scene.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(lon, lat, hei),
      orientation: {
        heading: viewPoint.Orientation.heading,
        pitch: viewPoint.Orientation.pitch,
        roll: viewPoint.Orientation.roll
      },
      easingFunction: Cesium.EasingFunction.LINEAR_NONE,
      duration: duration,
      complete: resolve,
      cancel: reject
    })
  })
}

/**
 * @description: 控制切换视角的状态
 * @param {*} viewer
 * @param {*} viewPoint
 * @param {*} duration
 * @param {*} callback
 */
export function flytoControl(viewer, viewPoint, duration, callback) {
  let position = viewPoint.position
  let orientation = viewPoint.orientation
  viewer.scene.camera.flyTo({
    easingFunction: Cesium.EasingFunction.QUADRATIC_IN,
    destination: position,
    orientation: orientation,
    duration: duration,
    complete: callback
  })
}

/**
 * @description: 获取相机位置以及角度信息
 * @param {*} viewer
 */
export function GetCameraPosition(viewer) {
  //var viewer = this._viewer;
  var handler = new Cesium.ScreenSpaceEventHandler(viewer.canvas)
  handler.setInputAction(function (lclickment) {
    var scene = viewer.scene
    var ellipsoid = scene.globe.ellipsoid
    //var cartesian = LoadCesium.Viewer.camera.pickEllipsoid(lclickment.position, ellipsoid);
    var cartesian = viewer.scene.pickPosition(lclickment.position)
    /*eslint-disable-next-line */
    console.log(lclickment.position)
    // console.log("笛卡尔坐标:" + cartesian);

    if (cartesian) {
      var cartographic = ellipsoid.cartesianToCartographic(cartesian)
      var clicklon = Cesium.Math.toDegrees(cartographic.longitude).toFixed(7)
      var clicklat = Cesium.Math.toDegrees(cartographic.latitude).toFixed(7)
      var lon = Cesium.Math.toDegrees(
        viewer.camera.positionCartographic.longitude
      ).toFixed(7)
      var lat = Cesium.Math.toDegrees(
        viewer.camera.positionCartographic.latitude
      ).toFixed(7)
      //地理高度
      var clickheight = (cartographic.height + 1).toFixed(2)
      //相机高度
      var height = viewer.camera.positionCartographic.height.toFixed(7)
      getCameraViewPoint(viewer)
      const cameraInfo = {
        position: {
          longitude: lon,
          latitude: lat,
          height: height
        }
      }
      /*eslint-disable-next-line */
      console.log(JSON.stringify(cameraInfo))
      /*eslint-disable-next-line */
      console.log(
        "鼠标点击经纬度:" + clicklon + "," + clicklat + "," + clickheight
      )
      /*eslint-disable-next-line */
      console.log(cartesian)
    }
  }, Cesium.ScreenSpaceEventType.LEFT_CLICK)
}
