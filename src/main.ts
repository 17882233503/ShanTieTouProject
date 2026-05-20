/*
 * @Date: 2023-03-21 20:56:25
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-12-14 22:45:25
 * @FilePath: \Component\src\main.ts
 */
import { createApp } from "vue"
import App from "./App.vue"
import router from "./router"
import store from "./store"

import "element-plus/theme-chalk/index.css" // all css in element-ui
import "@/utils/AvoidDebounce/Date" // 挂载日期格式化函数

createApp(App).use(store).use(router).mount("#app")
