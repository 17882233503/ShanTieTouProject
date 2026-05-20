/*
 * @Author: Lincong-pro
 * @Date: 2023-04-16 09:08:39
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-04-23 22:16:58
 * @FilePath: \tky-sfc\src\utils\Common\CameraControl.ts
 * @Description: 此处主要实现相机的控制【缩放、旋转、位移】
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */
import { DTScopeEngine } from "./Viewer"
import { ScreenSpaceCameraController } from "Cesium"
import { cartesian3ToCartographic } from "@/utils/Common/Transform"

/**
 * @description: 禁用相机控制
 * @return {void}
 */
const disableCamera = function () {
  const viewer = DTScopeEngine.viewer
  const cameraController: ScreenSpaceCameraController =
    viewer.scene.screenSpaceCameraController
  // disable the default event handler
  cameraController.enableRotate = false
  cameraController.enableTranslate = false
  cameraController.enableZoom = false
  cameraController.enableTilt = false
  cameraController.enableLook = false
}

/**
 * @description: 启用相机控制
 * @return {void}
 */
const enableCamera = function () {
  const viewer = DTScopeEngine.viewer
  const cameraController: ScreenSpaceCameraController =
    viewer.scene.screenSpaceCameraController
  // enable the default event handler
  cameraController.enableRotate = true
  cameraController.enableTranslate = true
  cameraController.enableZoom = true
  cameraController.enableTilt = true
  cameraController.enableLook = true
}
/**
 * @description: 制作窗口抖动效果
 * @return {void}
 */
const windowShake = () => {
  let viewer = DTScopeEngine.viewer
  let cameraHeight = cartesian3ToCartographic(viewer.camera.position).height
  let moveRate = cameraHeight / 100

  const shake = () => {
    // step1
    viewer.camera.moveLeft(moveRate)
    // step2
    setTimeout(() => {
      viewer.camera.moveUp(moveRate)
      // step3
      setTimeout(() => {
        viewer.camera.moveDown(moveRate)
        // step4
        setTimeout(() => {
          viewer.camera.moveRight(moveRate)
        }, 100)
      }, 100)
    }, 100)
  }
  let count = 0
  let timerId = setInterval(() => {
    ++count
    if (count > 24) {
      clearTimeout(timerId)
    } else {
      shake()
    }
  }, 200)
}

export { disableCamera, enableCamera, windowShake }
