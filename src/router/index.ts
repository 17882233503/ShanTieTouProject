/*
 * @Date: 2023-03-21 20:56:25
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-08-24 16:01:28
 * @FilePath: \daduhe-sfc\src\router\index.ts
 */
import { createRouter, createWebHashHistory, RouteRecordRaw } from "vue-router"

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    redirect: "/home/component",
    meta: {
      keepAlive: false
    }
  },
  {
    path: "/home",
    name: "home",
    component: () => import("../views/Home.vue"),
    meta: {
      keepAlive: true
    },
    children: [
      {
        path: "component",
        name: "component",
        component: () => import("../views/ComponentLevel/index.vue"),
        meta: {
          keepAlive: true
        },
        children: [
          // 项目介绍页面
          {
            path: "projInfo",
            name: "projInfo",
            component: () =>
              import("@/components/LeftPanel/components/ProjInfo.vue"),
            meta: {
              keepAlive: true
            }
          },
          // 工程进度模拟
          {
            path: "progressSimula",
            name: "progressSimula",
            component: () =>
              import("@/components/LeftPanel/components/ProgressSimula.vue"),
            meta: {
              keepAlive: true
            }
          },
          // 进度校核
          {
            path: "splitCompare",
            name: "splitCompare",
            component: () =>
              import("@/components/LeftPanel/components/SplitCompare.vue"),
            meta: {
              keepAlive: true
            }
          },
          // 工程进度
          {
            path: "engineerProgress",
            name: "engineerProgress",
            component: () =>
              import("@/components/LeftPanel/components/monitor.vue"),
            meta: {
              keepAlive: true
            }
          },
          // 工程推演
          {
            path: "predict",
            name: "predict",
            component: () =>
              import("@/components/LeftPanel/components/ProgressPredict.vue"),
            meta: {
              keepAlive: true
            }
          }
        ]
      }
    ]
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
