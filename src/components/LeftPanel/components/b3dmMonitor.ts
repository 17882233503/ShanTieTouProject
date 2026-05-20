/*
 * @Author: Lincong-pro
 * @Date: 2023-07-21 08:03:06
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-08-27 22:46:01
 * @FilePath: \daduhe-sfc\src\components\LeftPanel\components\b3dmMonitor.ts
 * @Description: b3dm 检测器
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */
//@ts-ignore
import { Cesium3DTileFeature, Primitive, defined, Color } from "Cesium" //@ts-ignore
import { DTScopeEngine } from "@/utils/Common/Viewer"
import store from "@/store"

///////////////////////////////////////////////////////////////// 进度模拟 /////////////////////////////////////////////////////////////////

export default abstract class B3dmMonitor {
  /**
   * @description: B3DM 监测器
   * @param {string} layer
   * @return {void}
   */
  constructor(layer: string) {
    this.b3dmLayer = layer
  }

  /**
   * @description: 开启 B3DM 捕捉(最好还是清空一下图层，让用户重新加载一遍)
   * @return {void}
   */
  activated() {
    // find refrence to the layer
    const layers = DTScopeEngine.viewer.DTScene.layers
    let findIt = false
    for (let subLayers of layers) {
      // let subLayersT = subLayers.values
      for (let i = 0; i < subLayers[1].values.length; i++) {
        let subLayer = subLayers[1].values[i]
        //@ts-ignore
        if (subLayer._label == this.b3dmLayer) {
          //@ts-ignore
          this.layerPrimitive = subLayer
          findIt = true
          break
        }
      }
      if (findIt) {
        break
      }
    }
    // bind Events
    //@ts-ignore
    this.layerPrimitive._featureSet.colorBlendMode = 0
    //@ts-ignore
    if (!store.state.ui_store["loadingTileset"]) {
      store.commit("ui_store/setLoadingTileset", true)
      this.isLoadedCollection = true
      // storage the reference to the tile
      //@ts-ignore
      this.layerPrimitive._featureSet.tileLoad.addEventListener(
        this.onTileLoadCB.bind(this)
      )
    } else {
      // hidden all the b3dms
      this.changeB3dmVisible(false)
      //@ts-ignore
      this.layerPrimitive._featureSet.tileVisible.addEventListener(
        this.onTileLoadCB.bind(this)
      )
      // show all the b3dms
      this.changeB3dmVisible(true) // collection the b3dm
    }

    //   layer._featureSet.allTilesLoaded.addEventListener(function () {
    //     console.log(layer._label, "所有瓦片数据加载完毕")
    //   })

    // if the layer has features
    //@ts-ignore
    if (this.layerPrimitive._featureSet) {
      // bind event
      //@ts-ignore
      this.layerPrimitive.clickEvent((featureInfo, feature, click) => {
        this.bindEvent(this.layerPrimitive, featureInfo, feature, click)
      }, true)
      // search origin primitive in primitives
      //@ts-ignore
      const layerUrl = this.layerPrimitive._featureSet._url

      this.resetCompanyMaxScreenSpaceError(
        layerUrl,
        DTScopeEngine.viewer.scene.primitives._primitives
      )
    }
  }

  /**
   * @description: 关闭 B3DM 捕捉并释放空间
   * @return {void}
   */
  deactivated() {
    // false
    if (typeof this.preClickFeature.feature != "undefined") {
      this.preClickFeature.feature.color = this.preClickFeature.color
    }

    if (this.isLoadedCollection) {
      // storage the reference to the tile
      //@ts-ignore
      this.layerPrimitive._featureSet.tileLoad.removeEventListener(
        this.onTileLoadCB.bind(this)
      )
    } else {
      //@ts-ignore
      this.layerPrimitive._featureSet.tileVisible.removeEventListener(
        this.onTileLoadCB.bind(this)
      )
    }

    // unbind event
    //@ts-ignore
    this.layerPrimitive.removeClickEvent()
  }

  //! Interface //////////////////////////////////////////

  /**
   * @description: 设置b3dm时候的回调函数，由子类自行实现
   * @return {void}
   */
  abstract featureInfoSetCallback(): void

  /**
   * @description: 关闭vue的操作
   * @return {void}
   */
  abstract vueHiddenOperation(): void

  //! 辅助函数 //////////////////////////////////////////

  /**
   * @description: tile加载的时候的回调函数 - 可能还是需要使用 tileVisible会比较可靠
   * @param {b3dms} tile 一个瓦片集合是一堆b3dm
   * @return {void}
   */
  private onTileLoadCB(tile) {
    let guid = tile.content._batchTable._properties.guid[0]
    if (this.guids.indexOf(guid) == -1) {
      this.guids.push(guid)
      this.tiles.push(tile)
    }
  }

  /**
   * @description: 从原生的图层中找到对应的图层url
   * @param {string} layerUrl 图层url
   * @param {Array} layerCollection viewer中的原生图层
   * @return {void}
   */
  private resetCompanyMaxScreenSpaceError(
    layerUrl: string,
    layerCollection: Array<Primitive>[]
  ) {
    for (const layer of layerCollection) {
      //@ts-ignore
      if (layer._url == layerUrl) {
        // @ts-ignore 重设可见性的策略
        layer.maximumScreenSpaceError = 2 //@ts-ignore
        layer.maximumMemoryUsage = 60960
      }
    }
  }

  /**
   * @description: 改变显示状态，所有都用这个b3dm控制，就不用layer控制
   * @param {boolean} status
   * @return {void}
   */
  protected changeB3dmVisible(status: boolean) {
    // extract feature and hidden it
    for (let i = 0; i < this.tiles.length; i++) {
      // console.log(tiles[i].content._batchTable.featuresLength)
      // debugger
      for (let j = 0; j < this.tiles[i].content.featuresLength; ++j) {
        let feature = this.tiles[i].content.getFeature(j)
        feature.show = status
        feature.color = new Color(1.0, 1.0, 1.0, 1.0)
      }
    }
  }

  /**
   * @description: 绑定点击事件(Company API)
   * @param {Layer} layer
   * @param {string[]} featureInfo
   * @param {b3dm} feature
   * @param {*} click
   * @return {void}
   */
  private bindEvent(layer, featureInfo, feature, click) {
    if (defined(feature)) {
      if (feature == this.preClickFeature.feature) {
        this.preClickFeature.feature = undefined // 置空状态
        feature.color = this.preClickFeature.color
        this.vueHiddenOperation()
        return
      }

      // let UIDName = layer.UIDName
      // console.log(feature)
      if (typeof this.preClickFeature.feature != "undefined") {
        this.preClickFeature.feature.color = this.preClickFeature.color
      }
      this.preClickFeature.feature = feature
      this.preClickFeature.color = feature.color // save color

      feature.color = new Color(1.0, 127 / 255, 0.0, 0.6)

      this.featureInfoUniqueId = featureInfo.unique_id
      // console.log(featureInfo.unique_id) //id

      this.featureInfoProxy = new Proxy(this.curFeatureInfo, {
        get(target: any, prop: string) {
          return target[prop]
        },
        set: (target: any, prop: string, value: any, receiver: any) => {
          Reflect.set(target, prop, value, receiver)
          this.featureInfoSetCallback() // 执行回调函数
          return true
        }
      })
      this.featureInfoProxy.value = featureInfo // cesium中的属性丢失，可以在json中继续寻找【代理对象执行回调函数】
    }
  }

  public tiles = [] // 每一次加载的tile的数量，[[],[],[]] --- Cesium 每一次捕捉的为tile
  protected guids = [] // --- 用于去重，实质并无多大作用
  public features = new Array<{
    unique_id: string
    feature: Cesium3DTileFeature
  }>() // id -> feature 的映射 --- 一个b3dm代表一个feature

  protected preClickFeature = {
    feature: undefined,
    color: undefined
  } // 上一个变色的feature

  protected b3dmLayer: undefined | string = undefined

  protected layerPrimitive: undefined | Primitive = undefined // 真实的Layer

  private isLoadedCollection = false // 是否是通过加载获取的b3dm

  protected curFeatureInfo: object = { value: {} } // 当前需要在屏幕上显示的内容

  protected featureInfoUniqueId: string | undefined = undefined //  显示内容的id

  featureInfoProxy = undefined
}
