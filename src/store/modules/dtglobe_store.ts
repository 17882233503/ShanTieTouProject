/*
 * @Author: Guo yongxin
 * @Date: 2022-08-03 12:20:58
 * @LastEditTime: 2023-06-27 14:31:25
 * @LastEditors: Lincong-pro
 * @Description: Define some state for DTScope Engine.
 * @FilePath: \tky-sfc\src\store\modules\dtglobe_store.ts
 */

import * as Type from "@/store/mutations-type"

const state = {
  cursorType: Type.CURSORTYPE.PAN
}

const mutations = {
  [Type.CHANGECURSORTYPE](state: any, payLoad: number) {
    state.cursorType = payLoad
  }
}

export default {
  namespaced: true,
  state,
  mutations
}
