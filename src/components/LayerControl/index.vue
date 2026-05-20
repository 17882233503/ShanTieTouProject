<!--
 * @Author: Lincong-pro
 * @Date: 2023-06-25 13:18:10
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-08-29 20:17:23
 * @FilePath: \daduhe-sfc\src\components\LayerControl\index.vue
 * @Description: 图层控件-基于树形控件
 * Copyright (c) 2023 by VGE, All Rights Reserved. 
-->
<template>
  <div class="container">
    <p>构件目录树</p>
    <Tree class="tree" :data="data"></Tree>
  </div>
</template>

<script lang="ts" setup>
import Tree from "./Tree.vue"
import { TreeNode, LayerType } from "./utils"

//@ts-ignore
const data: TreeNode = [
  // 直接显示施工进展的子项，移除"施工进展"这个父节点
  // {
  //   id: 11,
  //   label: "智能进度模型",
  //   visible: false,
  //   type: LayerType.DT3DTiles,
  //   option: {
  //     brightness: 1.0,
  //     url: "/WholeRoute/tileset.json"
  //   }
  // },
  // {
  //   id: 12,
  //   label: "逆向建模模型",
  //   visible: true,
  //   type: LayerType.DT3DTiles,
  //   option: {
  //     brightness: 1.0,
  //     url: "/MS2_IFCTiles/tileset.json"
  //   }
  // },
  {
    id: 13,
    label: "三百梯设计模型",
    visible: true,
    type: LayerType.DT3DTiles,
    option: {
      brightness: 1.0,
      url: "/Sanbaiti02IFC_Tile/tileset.json"
    }
  },
  {
    id: 14,
    label: "三百梯特大桥",
    visible: false,
    type: LayerType.DT3DTiles,
    option: {
      brightness: 1.0,
      url: "/Sanbaiti-230323/tileset.json"
    }
  },
  {
    id: 15,
    label: "地理环境",
    visible: false,
    collapsed: true,
    children: [
      {
        id: 151,
        label: "基础影像",
        visible: true,
        type: LayerType.DTImagery,
        option: {
          brightness: 1.0,
          url: "https://t0.tianditu.gov.cn/img_w/wmts?service=wmts&request=GetTile&version=1.0.0&LAYER=img&tileMatrixSet=w&TileMatrix={TileMatrix}&TileRow={TileRow}&TileCol={TileCol}&style=default&format=tiles&tk=cdec931d67bc7a2ffcd02386256a0314",
          //@ts-ignore
          serviceType: Cesium.DTIMAGELAYERSERVICETYPE.WMTS,
          format: "image/jpeg",
          maximumLevel: "18",
          tileMatrixSetID: "GoogleMapsCompatible",
          style: "default",
          layer: "BasicLayer",
          tilingScheme: 1
        }
      },
      // 该图层需要被高度控制
      {
        id: 152,
        label: "高德地图注记",
        visible: false,
        type: LayerType.DTImagery,
        option: {
          url: "http://webst02.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8",
          minimumLevel: 4,
          maximumLevel: 18,
          //@ts-ignore
          serviceType: Cesium.DTIMAGELAYERSERVICETYPE.TempURL,
          format: "image/jpeg",
          tileMatrixSetID: "GoogleMapsCompatible",
          style: "default",
          layer: "BasicLayer",
          tilingScheme: 1
        }
      },
      {
        id: 153,
        label: "World Ocean Base",
        visible: false,
        type: LayerType.DTImagery,
        option: {
          url: "https://services.arcgisonline.com/arcgis/rest/services/World_Physical_Map/MapServer",
          //@ts-ignore
          serviceType: Cesium.DTIMAGELAYERSERVICETYPE.ARCGISIMAGESERVICE,
          format: "image/jpeg",
          maximumLevel: "18",
          tileMatrixSetID: "GoogleMapsCompatible",
          style: "default",
          layer: "BasicLayer",
          tilingScheme: 1
        }
      },
      {
        id: 154,
        label: "全球地形",
        visible: true, //@ts-ignore
        type: LayerType.CesiumIonTerrain,
        option: {
          //@ts-ignore
          url: Cesium.IonResource.fromAssetId(1, {
            accessToken:
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJlODE0MTRjZC0zZjQ3LTQxNTctYjE0NC05NGY1MjA0ZDgxYmMiLCJpZCI6OTg4MjAsImlhdCI6MTY4NTE2MjA1Mn0.FxQ9MoKycjkrZFuExULXjjgjHVxYTQ4qsSieZLLjWyQ",
            server: "https://api.cesium.com"
          }),
          requestVertexNormals: true,
          requestWaterMask: true
        }
      }
    ]
  },
  // {
  //   id: 16,
  //   label: "采样数据",
  //   children: [
  //     {
  //       id: 161,
  //       label: "P220423",
  //       visible: false,
  //       type: LayerType.DT3DTiles,
  //       option: {
  //         brightness: 1.0,
  //         url: "/P220423/tileset.json"
  //       }
  //     },
  //     {
  //       id: 162,
  //       label: "P220613",
  //       visible: false,
  //       type: LayerType.DT3DTiles,
  //       option: {
  //         brightness: 1.0,
  //         url: "/P220613/tileset.json"
  //       }
  //     },
  //     {
  //       id: 163,
  //       label: "P230108",
  //       visible: false,
  //       type: LayerType.DT3DTiles,
  //       option: {
  //         brightness: 1.0,
  //         url: "/P230108/tileset.json"
  //       }
  //     }
  //   ],
  //   collapsed: true,
  //   visible: false
  // },
  {
    id: 2,
    label: "桥梁构件分解",
    children: [
      {
        id: 21,
        label: "上部结构",
        children: [
          {
            id: 211,
            label: "简支梁",
            visible: true,
            type: LayerType.CesiumB3DM
          },
          {
            id: 212,
            label: "连续梁",
            visible: true,
            type: LayerType.CesiumB3DM
          }
        ],
        collapsed: true,
        visible: true
      },
      {
        id: 22,
        label: "下部结构",
        children: [
          {
            id: 221,
            label: "桩基",
            visible: true,
            type: LayerType.CesiumB3DM
          },
          {
            id: 222,
            label: "承台",
            visible: true,
            type: LayerType.CesiumB3DM
          },
          {
            id: 223,
            label: "墩身",
            visible: true,
            type: LayerType.CesiumB3DM
          },
          {
            id: 224,
            label: "墩帽",
            visible: true,
            type: LayerType.CesiumB3DM
          }
        ],
        collapsed: true,
        visible: true
      },
      {
        id: 23,
        label: "桥梁结构监测",
        collapsed: false,
        children: [
          {
            id: 231,
            label: "正常",
            visible: false,
            type: LayerType.CesiumB3DM
          },
          {
            id: 232,
            label: "低风险",
            visible: false,
            type: LayerType.CesiumB3DM
          },
          {
            id: 233,
            label: "高风险",
            visible: false,
            type: LayerType.CesiumB3DM
          }
        ]
      }
    ],
    collapsed: true
  }

  // {
  //   id: 4,
  //   label: "测试",
  //   children: [
  //     {
  //       id: 41,
  //       label: "大渡河特大桥主要结构01",
  //       visible: false,
  //       type: LayerType.DT3DTiles,
  //       option: {
  //         brightness: 1.0,
  //         url: "/testData/大渡河特大桥主要结构01/tileset.json",
  //         scale: [1, 1, 1]
  //       }
  //     }
  //   ]
  // }
]
</script>

<style lang="scss" scoped>
.down-button {
  position: absolute;
  left: 120px;
  bottom: -25px;
}
.container {
  box-sizing: border-box;
  position: absolute;
  top: 50%;
  right: 10px;
  transform: translateY(-50%);

  --tree-panle-height: 570px;
  --tree-panel-width: 190px;
  --title-bar-height: 31px;
  height: var(--tree-panle-height);
  width: var(--tree-panel-width);
  background-color: rgba(18, 62, 112, 0.8);

  a {
    text-decoration: none;
  }

  p {
    padding: 4px 0 4px 4px;
    text-align: center;
    position: relative;
    height: var(--title-bar-height);
    border-bottom: 1px solid #346970;
    background-color: rgba(35, 81, 117, 0.8);
    border-radius: 10px 10px 0 0;
  }
  .tree {
    font-size: 16px;
    position: relative;

    top: 0;
    height: calc(var(--tree-panle-height) - var(--title-bar-height));
    width: var(--tree-panel-width);
    padding-top: 5px;
    padding-right: 7px; // 滚动条的面积
  }
}
</style>
