/*
 * @Date: 2023-03-21 20:56:25
 * @LastEditors: OBKoro1
 * @LastEditTime: 2023-03-21 22:26:16
 * @FilePath: \tky-sfc\src\shims-vue.d.ts
 */
/* eslint-disable */
declare module "*.vue" {
  import type { DefineComponent } from "vue"
  const component: DefineComponent<{}, {}, any>
  export default component
}
declare module "*./store"
