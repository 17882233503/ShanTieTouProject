<!--
 * @Author: Lincong-pro
 * @Date: 2023-07-21 14:31:25
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-08-29 19:59:26
 * @FilePath: \daduhe-sfc\src\components\LeftPanel\components\TableInfo.vue
 * @Description: 显示构件信息面板
 * Copyright (c) 2023 by VGE, All Rights Reserved. 
-->
<template>
  <div class="featureInfo">
    <el-table :data="props.tableData" style="width: 100%">
      <el-table-column
        align="center"
        :show-overflow-tooltip="true"
        prop="IfcType"
        label="IfcType"
      ></el-table-column>
      <el-table-column
        prop="name"
        label="名称"
        align="center"
        :show-overflow-tooltip="true"
        :resizable="true"
      ></el-table-column>

      <el-table-column
        align="center"
        prop="节段名称"
        label="节段名称"
      ></el-table-column>
      <el-table-column
        align="center"
        prop="所属结构"
        label="所属结构"
      ></el-table-column>
      <el-table-column
        align="center"
        prop="计划开工时间"
        label="计划开工时间"
      ></el-table-column>
      <el-table-column
        align="center"
        prop="实际开工"
        label="实际开工"
      ></el-table-column>
      <el-table-column
        align="center"
        prop="计划完工时间"
        label="计划完工时间"
      ></el-table-column>
      <el-table-column
        align="center"
        prop="实际完工时间"
        label="实际完工时间"
      ></el-table-column>
      <el-table-column
        v-if="showPredict"
        align="center"
        prop="推演完工"
        label="推演完工"
      >
      </el-table-column>
    </el-table>
  </div>
</template>

<script lang="ts" setup>
interface TableData {
  IfcType: string
  name: string
  计划开工时间: string
  计划完工时间: string
  节段名称: string
  所属结构: string
  实际完工时间: string
  实际开工: string
  推演完工: string
}

const props = defineProps<{
  tableData: Array<TableData>
  showPredict: boolean
}>()
</script>

<style lang="scss" scoped>
.featureInfo {
  width: 1000px;
  position: absolute;
  left: 50%;
  top: 220px;
  transform: translate(-50%, -50%);
  z-index: 10;
}

:deep(.el-table td.el-table__cell div) {
  white-space: nowrap;
}
:deep(.el-table) {
  --el-table-bg-color: transparent;
  --el-table-tr-bg-color: rgba(0, 0, 0, 0.5);
  --el-table-header-bg-color: rgba(0, 0, 0, 0.7);
  --el-table-text-color: rgba(255, 255, 255, 0.5);
  --el-table-header-text-color: rgba(255, 255, 255, 0.7);
  --el-table-row-hover-bg-color: rgba(0, 0, 0, 0.7);
}
</style>
