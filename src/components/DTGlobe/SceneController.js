/*
 * @Author: Lincong-pro
 * @Date: 2023-02-16 09:48:56
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-03-12 22:52:20
 * @FilePath: \geoproject2.0\src\components\DTGlobe\SceneController.js
 * @Description: 场景控制器 - 非响应式
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */
class SceneController {
  /**
   * @description: 单例封装 - 实现SceneController返回
   * @return {SceneController}
   */
  static getInstance() {
    if (!this.instance) {
      this.instance = new SceneController()
    }
    return this.instance
  }

  /**
   * @description: 添加Viewer
   * @param {*} viewer
   * @return {void}
   */
  setViewer(viewer) {
    this._viewer = viewer
  }

  /**
   * @description: store the clipping primitive
   * @param {*} value
   * @return {void}
   */
  setClipping(value) {
    this._clipping = value
    // hide the layer default
    this._clipping.show = false
  }

  constructor() {
    //////////////////////////////! singleton: control the layers visibility //////////////////////////////
    /*eslint-disable*/
    this._clipping = undefined // clipping instance
    this._buildingctner = undefined // buildingctner instance
    this._hdbuildingctner = undefined // hdbuildingctner instance
    this._machinectner = undefined // machinectner instance
    this._queryControl = undefined // query control instance
  }
  //////////////////////////////!  getters and setters //////////////////////////////
  get skyAtmosphere() {
    return this._skyAtmosphere
  }
  /**
   * @description: call the api of the company
   * @param {*} value
   * @return {void}
   */
  set skyAtmosphere(value) {
    if (this._viewer) {
      this._viewer.scene.skyAtmosphere.show = value
    }
  }

  get globeShow() {
    return this._globeShow
  }

  /**
   * @description: call the api of the company to control the globe layer
   * @param {*} value
   * @return {void}
   */
  set globeShow(value) {
    /*eslint-disable-next-line */
    if (this._viewer) {
      this._viewer.scene.globe.show = value
    }
  }

  get clipping() {
    return this._clipping.show
  }

  /**
   * @description: call the api of the company to control the clipping layer
   * @param {*} value
   * @return {void}
   */
  set clipping(value) {
    this._clipping.show = value
  }

  get buildingctner() {
    return this._buildingctner
  }

  /**
   * @description: call the api of the company to control the scene layer
   * @param {*} value
   * @return {void}
   */
  set buildingctner(value) {
    this._buildingctner = value
  }

  get hdbuildingctner() {
    return this._hdbuildingctner
  }

  /**
   * @description: call the api of the company to control the scene layer
   * @param {*} value
   * @return {void}
   */
  set hdbuildingctner(value) {
    this._hdbuildingctner = value
  }

  get machinectner() {
    return this._machinectner
  }

  /**
   * @description: call the api of the company to control the main layer
   * @param {*} value
   * @return {void}
   */
  set machinectner(value) {
    this._machinectner = value
  }

  get queryControl() {
    return this._queryControl
  }

  /**
   * @description: global query control to show the model information
   * @param {*} value
   * @return {void}
   */
  set queryControl(value) {
    this._queryControl = value
  }
}

export default SceneController
