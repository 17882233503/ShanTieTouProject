<!--
 * @Author: Bokai Duan 461758949@qq.com
 * @Date: 2023-04-11 13:28:31
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-06-27 08:59:05
 * @FilePath: \tky-sfc\src\components\LeftPanel\components\ProjInfo.vue
 * @Description: 项目介绍
-->
<template>
  <div class="proInfo">
    <p>三百梯水库道岔特大桥</p>
    <p>地处---重庆市九龙坡区及高新区，位于---直线及R=4200m曲线及缓和曲线上</p>
    <p>
      曲线上简支梁按平分中矢布置设计范围，左幅---DK16+859.449，右幅---DK16+850.099～DK20+820.889
    </p>
    <p>全长---3970m 中心里程---DK18+754.704</p>
    <p>包括墩台---108个，承台---116个，明挖基础---2个</p>
  </div>
</template>

<script></script>

<style lang="scss" scoped>
.proInfo {
  position: absolute;
  border-radius: 10px 10px;
  left: 50%;
  transform: translate(-50%);
  width: 1000px;
  height: 200px;
  top: 180px;
  z-index: 1000;
  font-size: 20px;
  line-height: 30px;
  padding: 15px 15px;
  overflow: hidden;
  color: rgb(241, 241, 238);
  background: rgba(8, 19, 80, 0.6);
  border: 4px solid rgba(21, 47, 196, 0.6);
  box-shadow: 12px 12px 12px 6px rgba(93, 144, 231, 0.6);
}
.proInfo:hover {
  background: rgba(8, 19, 80, 0.4);
  border: 4px solid rgba(21, 47, 196, 0.4);
  box-shadow: 12px 12px 12px 6px rgba(93, 144, 231, 0.4);
}
</style>
