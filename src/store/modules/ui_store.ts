/*
 * @Author: Lincong-pro
 * @Date: 2023-03-22 10:20:34
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-08-27 16:37:49
 * @FilePath: \daduhe-sfc\src\store\modules\ui_store.ts
 * @Description: 用于控制面板中的各种工具栏
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */

const state = {
  // 应用加载时的缓冲
  loadingWidgetVisible: true,
  loadingTileset: false, // 标识是否是第一次加载3DTile
  //! 临时的方法
  lianxuliangID: true, // 连续梁
  jianzhiliangID: true, // 简支梁
  dunmaoID: true, // 墩帽
  dunshenID: true, // 墩身
  zhuangjiID: true, // 桩基
  chengtaiID: true, // 承台
  //! 临时的方法 -> 控制工程进度
  finish: false,
  underConstruct: false,
  notConstruct: false
}

const mutations = {
  /**
   * @description: 设置当前是否加载loading
   * @param {any} state
   * @param {boolean} value
   * @return {void}
   */
  setLoadingWidgetVisible(state: any, value: boolean) {
    state.loadingWidgetVisible = value
  },

  setLoadingTileset(state: any, value: boolean) {
    state.loadingTileset = value
  },
  /**
   * @description: 设置构件状态
   * @param {any} state
   * @param {object} value
   * @return {void}
   */
  setComponentVisible(state: any, value: { name: string; status: boolean }) {
    state[value.name] = value.status
  }
}

export default {
  namespaced: true,
  state,
  mutations
}
