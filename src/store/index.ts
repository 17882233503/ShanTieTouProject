/*
 * @Author: changfanhao
 * @Date: 2023-02-28 10:15:02
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-06-27 14:46:02
 * @FilePath: \tky-sfc\src\store\index.ts
 * @Description:
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */
import { createStore } from "vuex"
import dtglobe_store from "./modules/dtglobe_store"
import ui_store from "./modules/ui_store"
export default createStore({
  modules: {
    dtglobe_store,
    ui_store
  }
})
