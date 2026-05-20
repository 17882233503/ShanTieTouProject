/*
 * @Author: changfanhao
 * @Date: 2023-02-27 18:21:57
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-06-29 10:08:05
 * @FilePath: \tky-sfc\vite.config.ts
 * @Description:
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */
import { defineConfig, loadEnv, ConfigEnv } from "vite"
import vue from "@vitejs/plugin-vue"
import htmlConfig from "vite-plugin-html-config"
import path from "node:path"
import { viteExternalsPlugin } from "vite-plugin-externals"
import AutoImport from "unplugin-auto-import/vite"
import Components from "unplugin-vue-components/vite"
import { ElementPlusResolver } from "unplugin-vue-components/resolvers"
import eslintPlugin from "vite-plugin-eslint"
import VueDevTools from "vite-plugin-vue-devtools"

let plugins = [vue(), eslintPlugin(), VueDevTools()]

const externalConfig = viteExternalsPlugin({
  Cesium: "Cesium"
})

const htmlConfigs = htmlConfig({
  headScripts: [
    {
      src: "./libs/Cesium/Cesium.js"
    }
  ],
  links: [
    {
      rel: "stylesheet",
      href: "./libs/Cesium/Widgets/widgets.css"
    }
  ]
})

const AutoImport_plugin = AutoImport({
  resolvers: [ElementPlusResolver()]
})

const Components_plugin = Components({
  resolvers: [ElementPlusResolver()]
})
plugins.push(externalConfig, htmlConfigs, AutoImport_plugin, Components_plugin)

const viteConfig = defineConfig((mode: ConfigEnv) => {
  const env = loadEnv(mode.mode, process.cwd())
  console.log("VITE_MODE: ", mode.mode)
  console.log("ENV: ", env)

  return {
    root: process.cwd(),
    build: {
      assetsDir: "./",
      sourcemap: "inline",
      minify: ["false"].includes(env.VITE_IS_MINIFY) ? false : true
    },
    base: mode.command == "serve" ? "./" : env.VITE_PUBLIC_PATH,
    plugins: plugins,
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
        components: path.resolve(__dirname, "src/components")
      },
      extensions: [".mjs", ".js", ".ts", ".json", ".tsx", ".jsx", ".vue"]
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@import "@/assets/style/variables.scss";`
        }
      }
    },
    server: {
      host: "0.0.0.0",
      port: env.VITE_PORT as unknown as number,
      open: true,
      cors: true,
      proxy: {
        "/api": {
          target: "http://localhost:9999",
          changeOrigin: true,
          rewrite(path) {
            return path.replace(/^\/api/, "")
          }
        },
        "/neo4j": {
          target: "http://localhost:7474",
          changeOrigin: true,
          rewrite(path) {
            return path.replace(/^\/neo4j/, "/db/data/transaction/commit")
          }
        },
        "/tky": {
          target: "https://apps.r93535.com",
          changeOrigin: true,
          rewrite(path) {
            return path.replace(/^\/tky/, "")
          }
        },
        "/lg": {
          target: "https://sso.r93535.com",
          changeOrigin: true,
          rewrite(path) {
            return path.replace(/^\/lg/, "")
          }
        }
      }
    }
    // publicDir: './',
    // outputDir: 'dist',
  }
})

export default viteConfig
