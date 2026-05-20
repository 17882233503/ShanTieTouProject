/*
 * @Author: Lincong-pro
 * @Date: 2023-03-13 11:01:42
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-08-24 18:26:47
 * @FilePath: \daduhe-sfc\src\utils\Common\Viewer.ts
 * @Description: 拆分Viewer创建类
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */
import * as Cesium from "Cesium"
import { GetCameraPosition } from "@/utils/CameraControl.js"
import { ScenesContainer } from "../ScenesContainer.js"
import SceneController from "@/components/DTGlobe/SceneController"
import store from "@/store"

//函数部分
export function DTScopeEngine(vueGlobalConfig) {
  store.commit("ui_store/setLoadingWidgetVisible", true)
  DTScopeEngine.loading = true
  if (vueGlobalConfig == null) {
    return
  }
  // create Cesium Viewer
  // @ts-ignore
  let viewer = Cesium.DTGlobeViewer.createViewer(
    Cesium,
    "cesiumContainer",
    false,
    {
      geocoder: false,
      useDefaultRenderLoop: false,
      targetFrameRate: 60,
      timeline: true, // 是否显示时间线控件
      animation: true, // 是否显示动画控件
      shouldAnimate: true,
      shadows: false,
      terrainShadows: Cesium.ShadowMode.DISABLED
    }
  )
  viewer.animation.container.style.visibility = "hidden"
  viewer.timeline.container.style.visibility = "hidden"
  // adapter to company api
  DTScopeEngine.viewer = viewer
  this._vueGlobalConfig = vueGlobalConfig
  //config the global viewer
  if (Cesium.defined(viewer)) {
    // Configure viewer parameters
    viewer.enviromentBrightness = 1.2
    viewer._cesiumWidget._creditContainer.style.display = "none"
    // Smooth the earth edge
    viewer.scene.postProcessStages.fxaa.enabled = true
    viewer._cesiumWidget._supportsImageRenderingPixelated = //@ts-ignore
      Cesium.FeatureDetection.supportsImageRenderingPixelated()
    viewer._cesiumWidget._forceResize = true
    //@ts-ignore
    if (Cesium.FeatureDetection.supportsImageRenderingPixelated()) {
      let vtxfDpr = window.devicePixelRatio
      while (vtxfDpr >= 2.0) {
        vtxfDpr /= 2.0
      }
      viewer.resolutionScale = vtxfDpr
    }
    // Control the components of DTScope Engine
    if (
      import.meta.env.VITE_DT_Cesium_SDK_Debugger_OpenLayerControl == "true"
    ) {
      //@ts-ignore
      new Cesium.DTLayerControl({ viewer })
    }
    if (import.meta.env.VITE_DT_Cesium_SDK_Debugger_OpenFPS == "true") {
      //@ts-ignore
      new Cesium.DTFPS(viewer)
    }
  } else {
    vueGlobalConfig.$Message({
      showClose: true,
      message: "DTScope引擎初始化失败!",
      type: "error"
    })
    throw new Cesium.DeveloperError("Init DTScope Engine Failed !")
  }
  // configure the SceneController
  let sceneController = SceneController.getInstance()
  sceneController.setViewer(DTScopeEngine.viewer)
  sceneController.globeShow = true
  sceneController.skyAtmosphere = true
  // Init DTScene
  this.initDTScene.apply(this)
  // this.loadClip.apply(this)
}

/**
 * 供js/ts进行调用
 * @returns {CesiumViewer}
 */
DTScopeEngine.viewer = undefined

/**
 * 通过传入一个回调函数执行getViewer回调的过程
 * @param {function} callback
 */
DTScopeEngine.getViewer = (callback) => {
  let timerId = undefined
  timerId = setTimeout(function monitor() {
    if (DTScopeEngine.loading) {
      timerId = setTimeout(monitor, 300)
    } else {
      clearTimeout(timerId)
      callback()
    }
  }, 100)
}

// 是否仍然处于初始化引擎中
DTScopeEngine.loading = true

// 静态属性
DTScopeEngine.instance = null

/**
 * es5单例模式
 * @param {appContext.config.globalProperties} vueGlobalConfig
 * @returns {DTScopeEngine} instance
 */
DTScopeEngine.getInstance = (vueGlobalConfig) => {
  if (!DTScopeEngine.instance) {
    DTScopeEngine.instance = new DTScopeEngine(vueGlobalConfig)
  }

  return DTScopeEngine.instance
}

DTScopeEngine.destroy = () => {
  DTScopeEngine.viewer.DTScene.destroyAllLayers(false)
  DTScopeEngine.viewer.destroy()
  DTScopeEngine.instance = null
}

/**
 * @description: Initialize the DTScene
 */
DTScopeEngine.prototype.initDTScene = function () {
  let viewer = DTScopeEngine.viewer
  // Set initial camera view
  let longitude = import.meta.env.VITE_DT_Scene_Camera_View_Longitude
  let latitude = import.meta.env.VITE_DT_Scene_Camera_View_Latitude
  let height = import.meta.env.VITE_DT_Scene_Camera_View_Height
  viewer.camera.setView({
    destination: Cesium.Cartesian3.fromDegrees(longitude, latitude, height),
    orientation: {
      heading: import.meta.env.VITE_DT_Scene_Camera_View_Heading,
      pitch: import.meta.env.VITE_DT_Scene_Camera_View_Pitch,
      roll: import.meta.env.VITE_DT_Scene_Camera_View_Roll
    }
  })
  // initialize the camera tool
  if (JSON.parse(import.meta.env.VITE_DT_DEBUG_MODEL)) {
    console.log("执行了吗")
    GetCameraPosition(viewer)
  }

  DTScopeEngine.loading = false
  store.commit("ui_store/setLoadingWidgetVisible", false)
  console.log(`DTScope Start Successfully!\t@ SWJTU,VGEGroup`)
}

/**
 * @description: 加载Building的标签
 * @return {void}
 */
DTScopeEngine.prototype.loadBLabel = function () {
  let viewer = DTScopeEngine.viewer
  let labelUrl =
    import.meta.env.VITE_DATA_URL +
    import.meta.env.VITE_DT_Scene_Label_UrL +
    "/scenes-building.json"
  let buildingctner = new ScenesContainer({
    handler: new Cesium.ScreenSpaceEventHandler(viewer.canvas),
    type: ScenesContainer.LabelType.Custom,
    url: labelUrl,
    scenes: []
  })
  // set the global instance variable
  SceneController.getInstance().buildingctner = buildingctner
  buildingctner.initialize().then(() => {
    buildingctner.create(viewer)
    buildingctner.activate(viewer, 0)
  })
}

/**
 * @description: 加载HDBuilding的标签
 * @return {void}
 */
DTScopeEngine.prototype.loadHDBLabel = function () {
  let viewer = DTScopeEngine.viewer
  let labelUrl =
    import.meta.env.VITE_DATA_URL +
    import.meta.env.VITE_DT_Scene_Label_UrL +
    "/HDscenes-building.json"
  let hdbuildingctner = new ScenesContainer({
    handler: new Cesium.ScreenSpaceEventHandler(viewer.canvas),
    type: ScenesContainer.LabelType.Custom,
    url: labelUrl,
    scenes: []
  })
  SceneController.getInstance().hdbuildingctner = hdbuildingctner
  hdbuildingctner.initialize().then(() => {
    hdbuildingctner.create(viewer)
  })
}

/**
 * @description: 加载大机的标签
 * @return {void}
 */
DTScopeEngine.prototype.loadMLabel = function () {
  let viewer = DTScopeEngine.viewer
  let labelUrl =
    import.meta.env.VITE_DATA_URL +
    import.meta.env.VITE_DT_Scene_Label_UrL +
    "/scenes-machine.json"
  let machinectner = new ScenesContainer({
    handler: new Cesium.ScreenSpaceEventHandler(viewer.canvas),
    url: labelUrl,
    // TODO: 下面的的mutation需要改变
    mutation: "changeVMachine",
    scenes: [],
    withroam: false
  })
  SceneController.getInstance().machinectner = machinectner
  machinectner.initialize().then(() => {
    machinectner.create(viewer, 1, 1)
    machinectner.activate(viewer)
    machinectner.deactivate()
  })
}

/**
 * @description: Load terrain clip
 * @return {void}
 */
DTScopeEngine.prototype.loadClip = function () {
  // let viewer = DTScopeEngine.viewer
  // let points = Cesium.Cartesian3.fromDegreesArrayHeights(DZInfo.ZDClipLine)
  // //@ts-ignore
  // let clipping = new Cesium.DTTerrainClippingPrimitive({
  //   geometryInstances: new Cesium.GeometryInstance({
  //     geometry: new Cesium.PolygonGeometry({
  //       polygonHierarchy: new Cesium.PolygonHierarchy(points)
  //     })
  //   }),
  //   scene: viewer.scene //必须添加此属性
  // })
  // // set the global instance variable
  // SceneController.getInstance().setClipping(clipping)
  // // add the clipping terrain to globe
  // viewer.scene.primitives.add(clipping)
}
