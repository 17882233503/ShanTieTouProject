<!--
 * @Date: 2023-03-21 20:56:25
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-07-25 07:59:23
 * @FilePath: \daduhe-sfc\src\App.vue
-->
<template>
  <div id="app">
    <div id="vgeLogo"></div>
    <div class="cesium-info"></div>
    <router-view />
  </div>
</template>

<script setup>
import { onMounted } from "vue"

onMounted(() => {
  let cesiumContainer = document.getElementsByClassName("cesium-info")[0]

  // const data = [
  //   {
  //     name: "Cesium版本信息",
  //     value: Cesium.VERSION
  //   },
  //   {
  //     name: "构建日期",
  //     value: Cesium.BUILD_DATE
  //   },
  //   {
  //     name: "编译器版本",
  //     value: Cesium.COMPILER_VERSION
  //   },
  //   {
  //     name: "版权信息",
  //     value: Cesium.CREDIT_TEXT
  //   }
  // ]

  // for (let i = 0; i < data.length; ++i) {
  //   let divNode = document.createElement("div")
  //   let keyNode = document.createElement("span")
  //   keyNode.appendChild(document.createTextNode(data[i].name))
  //   let valNode = document.createElement("span")
  //   valNode.appendChild(document.createTextNode(data[i].value))

  //   divNode.appendChild(keyNode)
  //   divNode.appendChild(valNode)
  //   divNode.classList.add("center-align")

  //   cesiumContainer.appendChild(divNode)
  // }
})
</script>

<style lang="scss">
.dt-center-slider-icon {
  transform: translate(-3px, -2px);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html,
body,
#app {
  width: 100%;
  height: 100%;
  overflow: hidden;
  color: rgb(255 255 255 / 100%);

  font-family: "Times New Roman";
  font-size: 16px;

  /* 火狐 */
  user-select: none;
  // overflow: hidden;
}

#vgeLogo {
  background-image: url("@/assets/images/vge.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  position: absolute;
  z-index: 9;
  right: 20px;
  bottom: 35px;
  width: 80px;
  height: 80px;
}

.cesium-info {
  position: absolute;
  display: block;
  left: 0;
  bottom: 0;
  z-index: 9;
  background-color: rgba(0, 0, 0, 0.7);
  .center-align {
    display: grid;
    grid-template-columns: 1fr 1fr;
    text-align: center;
    span {
      padding: 5px 3px;
    }
  }
}
</style>
