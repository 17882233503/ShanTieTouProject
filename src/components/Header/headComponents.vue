<!--
 * @Author: YangYuhan 861896230u@qq.com
 * @Date: 2023-03-08 16:56:46
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-07-03 15:11:31
 * @FilePath: \tky-sfc\src\components\Header\headComponents.vue
 * @Description: 头部路由
-->
<template>
  <div class="left">
    <div class="date">{{ stringDate }}</div>
    <div class="lLine">
      <img src="@/assets/images/header/u454.svg" alt="" />
    </div>
    <div class="time">{{ stringTime }}</div>
    <div class="lLine">
      <img src="@/assets/images/header/u454.svg" alt="" />
    </div>
    <div class="altitude">
      <div class="altitudeIcon">
        <img src="@/assets/images/header/u470.svg" alt="" />
      </div>
      <div class="altitudeText">3710m</div>
    </div>
    <div class="lLine">
      <img src="@/assets/images/header/u454.svg" alt="" />
    </div>
  </div>
  <div class="right">
    <div class="rLine">
      <img src="@/assets/images/header/u454.svg" alt="" />
    </div>
    <div v-for="(item, index) in list" :key="index" class="item">
      <div class="icon">
        <img :src="item.url" alt="" />
      </div>
      <router-link v-if="index != 0" :to="item.route" class="text">{{
        item.text
      }}</router-link>
      <div v-if="index == 0" class="text">{{ item.text }}</div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive, onMounted } from "vue"
import { onBeforeRouteLeave, useRouter } from "vue-router"
import { ElMessageBox } from "element-plus"
import { logout } from "@/api/dldz-requst"
import { awaitWrap } from "@/utils/Network/AwaitUtils"
import url1 from "@/assets/images/header/u457.svg"
import url2 from "@/assets/images/header/u453.svg"
import url3 from "@/assets/images/header/u447.svg"
import url4 from "@/assets/images/header/u450.svg"

const router = useRouter()
let stringTime = ref("")
let stringDate = ref("")
let list = reactive([
  { url: url1, text: "VGE", route: "" },
  { url: url2, text: "首页", route: "/home" },
  { url: url3, text: "消息", route: "/home" },
  { url: url4, text: "退出", route: "/" }
])
onMounted(() => {
  setInterval(() => {
    let date = new Date() //时间戳为10位需*1000，时间戳为13位的话不需乘1000
    let Y = date.getFullYear() + "年   "
    let M =
      (date.getMonth() + 1 < 10
        ? "0" + (date.getMonth() + 1)
        : date.getMonth() + 1) + "月"
    let D =
      (date.getDate() < 10 ? "0" + date.getDate() : date.getDate()) + "日     "
    let w = date.getDay()
    let W = ""
    switch (w) {
      case 1: {
        W = "	星期一"
        break
      }
      case 2: {
        W = "	星期二"
        break
      }
      case 3: {
        W = "	星期三"
        break
      }
      case 4:
        W = "	星期四"
        break
      case 5:
        W = "	星期五"
        break
      case 6:
        W = "	星期六"
        break
      case 0:
        W = "	星期日"
        break
    }
    stringDate.value = Y + M + D + W
    let h =
      (date.getHours() < 10 ? "0" + date.getHours() : date.getHours()) + " : "
    let m = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes()
    stringTime.value = h + m
  }, 1000)
})

/**
 * @description: 离开当前页面需要做的操作-组件路由监听
 * 注意，一定要写出next，切记不可(to, from)，同时async也是关键
 * @return {*}
 */
onBeforeRouteLeave(async (to, from, next) => {
  if (to.path == "/login") {
    await ElMessageBox.confirm("确定退出吗？", "提示", {
      distinguishCancelAndClose: true,
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning"
    })
      .then(async () => {
        await awaitWrap(logout())
        next()
      })
      .catch(() => {
        console.log("用户取消退出")
      })
  }
})
</script>

<style lang="scss" scoped>
.left {
  display: flex;
  z-index: 100;
  position: absolute;
  top: 7px;
  left: 15px;
  width: 487px;
  height: 40px;
  background-color: rgb(255 255 255 / 5.49%);

  .date {
    position: relative;
    top: 5px;
    width: 224px;
    height: 30px;
    line-height: 30px;
    font-size: 16px;
    font-weight: 400;
    text-align: center;
  }

  .lLine {
    display: flex;
    position: relative;
    top: 3px;
    width: 1px;
    height: 34px;
    color: #ffffff;
  }

  .time {
    position: relative;
    top: 5px;
    width: 80px;
    height: 30px;
    line-height: 30px;
    font-weight: 400;
    font-size: 16px;
    text-align: center;
  }

  .altitude {
    display: flex;
    width: 100px;
    height: 40px;

    .altitudeIcon {
      display: flex;
      position: relative;
      top: 10px;
      left: 5px;
      width: 20px;
      height: 20px;
    }

    .altitudeText {
      position: relative;
      top: 10px;
      left: 5px;
      width: 70px;
      height: 20px;
      line-height: 20px;
      font-weight: 400;
      font-size: 15px;
      text-align: center;
    }
  }

  .temperature {
    display: flex;
    width: 100px;
    height: 40px;

    .altitudeIcon {
      display: flex;
      position: relative;
      top: 10px;
      left: 5px;
      width: 20px;
      height: 20px;
    }

    .altitudeText {
      position: relative;
      top: 10px;
      left: 5px;
      width: 70px;
      height: 20px;
      line-height: 20px;
      font-weight: 400;
      font-size: 15px;
      text-align: center;
    }
  }
}

.right {
  z-index: 100;
  display: flex;
  position: absolute;
  top: 7px;
  right: 10px;
  width: 333px;
  height: 40px;
  background-color: rgb(255 255 255 / 5.49%);

  .rLine {
    display: flex;
    position: relative;
    top: 3px;
    left: 83px;
    width: 1px;
    height: 34px;
    color: #ffffff;
  }

  .item {
    display: flex;
    position: relative;
    left: 0;
    width: 83px;
    height: 100%;

    .icon {
      display: flex;
      position: relative;
      top: 9px;
      left: 14px;
      width: 20px;
      height: 22px;
    }

    .text {
      position: relative;
      top: 6px;
      left: 12px;
      width: 53px;
      height: 28px;
      line-height: 28px;
      color: #ffffff;
      font-size: 15px;
      text-align: center;
      text-decoration: none;
    }
  }
}
</style>
