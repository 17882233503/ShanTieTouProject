/*
 * @Author: WouRaoyu
 * @Date: 2021-04-12 12:38:48
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-06-28 11:51:17
 * @Description: file content
 * @FilePath: \tky-sfc\src\utils\SceneControl.js
 * @Copyright (c) : 2021 VrLab
 */

import router from "../router"
import * as Cesium from "Cesium"
import ArroundPointRoam from "./ArroundPointRoam.js"

function flytoControl(viewer, viewPoint, duration, callback) {
  let position = viewPoint.position
  let orientation = viewPoint.orientation
  viewer.scene.camera.flyTo({
    easingFunction: Cesium.EasingFunction.LINEAR_NONE,
    destination: position,
    orientation: orientation,
    duration: duration,
    complete: callback
  })
}

export class SceneControl {
  constructor(options) {
    this._init = false
    this._roaming = undefined
    this._uuid = options.uuid
    this._label = options.label
    this._icon = options.icon
    this._layers = options.layers
    this._router = options.router
    this._camera = options.camera
    this._doroam = options.doroam
  }

  init() {
    let pnt_camera = this._camera.position
    let pnt_center = new Cesium.Cartesian3(...this._icon.coord)
    var localToWorld_Matrix =
      Cesium.Transforms.eastNorthUpToFixedFrame(pnt_camera)
    var worldToLocal_Matrix = Cesium.Matrix4.inverse(
      localToWorld_Matrix,
      new Cesium.Matrix4()
    )
    var localPosition_B = Cesium.Matrix4.multiplyByPoint(
      worldToLocal_Matrix,
      pnt_center,
      new Cesium.Cartesian3()
    )
    var heading = Math.atan2(localPosition_B.x, localPosition_B.y)
    var xy = Math.sqrt(
      Math.pow(localPosition_B.x, 2) + Math.pow(localPosition_B.y, 2)
    )
    var pitch = Math.atan2(localPosition_B.z, xy)
    this._camera.orientation.heading = heading
    this._camera.orientation.pitch = pitch
  }

  custom(labels, iterator) {
    if (this._doroam) {
      this.init()
    }
    var cvs_text = Cesium.writeTextToCanvas(this._label, {
      fillColor: Cesium.Color.WHITE,
      font: "32px sans-serif",
      padding: 32
    })
    let position = new Cesium.Cartesian3(...this._icon.coord)
    position = Cesium.Cartographic.fromCartesian(position)
    position.height += this._icon.height

    var img_back = document.createElement("img")
    img_back.src = "./img/back@2x.png"
    var img_line = document.createElement("img")
    img_line.src = "./img/line@2x.png"
    img_back.onload = () => {
      let cvs = document.createElement("canvas")
      var ctx = cvs.getContext("2d")
      cvs.width = cvs_text.width
      cvs.height = cvs_text.height + 120
      ctx.drawImage(
        img_back,
        0,
        0,
        img_back.width,
        img_back.height,
        0,
        0,
        cvs_text.width,
        cvs_text.height
      )
      ctx.drawImage(cvs_text, 0, 0)

      img_line.onload = () => {
        ctx.drawImage(
          img_line,
          0,
          0,
          img_line.width,
          img_line.height,
          cvs_text.width / 2 - 60,
          cvs_text.height - 30,
          120,
          150
        )
        labels.add({
          position: Cesium.Cartographic.toCartesian(position),
          distanceDisplayCondition: new Cesium.DistanceDisplayCondition(
            0.0,
            500.0
          ),
          scaleByDistance: new Cesium.NearFarScalar(50.0, 4.0, 500.0, 0.0),
          id: iterator,
          image: cvs,
          show: false,
          scale: 1
        })
      }
    }
  }

  create(marks) {
    if (this._doroam) {
      this.init()
    }
    marks.push({
      position: new Cesium.Cartesian3(...this._icon.coord),
      height: this._icon.height,
      text: this._label,
      imagData: {
        topIcon: this._icon.topimg,
        bodyIcon: this._icon.bodyimg,
        backIcon: this._icon.backimg,
        isRoate: this._icon.isRoate,
        color: this._icon.color
      }
    })
    this._init = true
  }

  destroy() {
    this._init = false
  }

  hasinit() {
    return this._init
  }

  activate(viewer, flytime = 1) {
    if (!this._roaming && this._doroam) {
      this._roaming = new ArroundPointRoam({
        center: new Cesium.Cartesian3(...this._icon.coord),
        initview: this._camera,
        viewer: viewer,
        duration: 20
      })
    }
    flytoControl(viewer, this._camera, flytime, () => {
      if (this._doroam) {
        this._roaming.create()
        this._roaming.start()
      }
    })
    router.push(this._router)
  }

  deactivate() {
    if (this._roaming) {
      this._roaming.stop()
    }
    // router.push("/none");
  }
}

export function GenerateScene(viewer, handler, scenes_array, activate = true) {
  if (activate) {
    handler.setInputAction(function (lclickment) {
      var camera = viewer.camera
      var coord_click = viewer.scene.pickPosition(lclickment.position)
      var coord_camera = camera.position
      if (coord_click) {
        var scene_register = {
          uuid: Math.random().toString(16).substr(2, 12),
          label: "测试保存场景",
          icon: {
            coord: [coord_click.x, coord_click.y, coord_click.z],
            topimg: undefined,
            bodyimg: undefined,
            backimg: undefined,
            isRoate: false,
            height: 15
          },
          layers: ["测试图层_1", "测试图层_2", "测试图层_3"],
          router: "/router",
          camera: {
            orientation: {
              heading: camera.heading,
              pitch: camera.pitch,
              roll: camera.roll
            },
            position: {
              x: coord_camera.x,
              y: coord_camera.y,
              z: coord_camera.z
            }
          }
        }
        scenes_array.push(scene_register)
      }
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK)
  } else {
    handler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_CLICK)
  }
}
