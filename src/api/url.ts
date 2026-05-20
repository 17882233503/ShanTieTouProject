/*
 * @Author: Lincong-pro
 * @Date: 2023-03-10 11:57:42
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-06-15 15:49:47
 * @FilePath: \tky-sfc\src\api\url.ts
 * @Description: 地理地质后台服务器地址
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */

const BASE_URL =
  import.meta.env.MODE == "development"
    ? "https://vgetestpro.shop:8080"
    : "https://localhost:8080"
// const BASE_URL = import.meta.env.MODE == 'production' ? 'https://vgetestpro.shop:8080' : 'http://localhost:8080';
const COOKIE_VERIFY = "/user/cookie-verify"

const PASSWORD_LOGIN = "/user/login"

// 二维码的请求路径
const CAPTCHA_URL = "/user/code"
// 用户退出登陆
const LOGOUT_URL = "/user/logout"

// monitor url
const VITE_DATA_URL = import.meta.env.VITE_DATA_URL

// 监测点位数据 + 天气监测点位数据
const MONITOR_URL = VITE_DATA_URL + "/DTCZML/monitor/monitor_all.json"
const WEATHER_MONITOR_URL =
  VITE_DATA_URL + "/DTCZML/monitor/weathermonitor.json"
// 测试贴地数据
const LANDSLIDE_TRACK_URL =
  VITE_DATA_URL + "/DTCZML/hazard/animation/trajectory_p1.json"

// 滑坡模拟数据
const LANDSLIDE_SIMULATION_URL =
  VITE_DATA_URL + "/DTCZML/hazard/animation/landslide.json"
// 滚石动画帧数据
const STONE_SIMULATION_URL =
  VITE_DATA_URL + "/DTCZML/hazard/animation/trajectory_P.json"
// 泥石流模拟数据
const MUDSLIDE_SIMULATION_URL =
  VITE_DATA_URL + "/DTCZML/hazard/animation/mudslide.json"

const WATER_POLYGON_URL = VITE_DATA_URL + "/DTCZML/hazard/water.json"

// 单页面应用数据 - 滚石
const TRAJECTORY_BUFFER_URL =
  VITE_DATA_URL + "/DTCZML/hazard/Stone/trajectory_buffer_P1.json"
const ROAD_BUFFER_URL = VITE_DATA_URL + "/DTCZML/hazard/Stone/road_B_P.json"
const BUILDING_BUFFER_URL =
  VITE_DATA_URL + "/DTCZML/hazard/Stone/building_P_A.json"
const PROFLIES_LINE_URL =
  VITE_DATA_URL + "/DTCZML/hazard/Stone/proflies_LINE.json"
const PROFLIES_POINT_URL =
  VITE_DATA_URL + "/DTCZML/hazard/Stone/proflies_POINT_1.json"

// 单页面应用数据 - 滑坡
const TRAJECTORY_BUFFER_URL_LANDSLIDE =
  VITE_DATA_URL + "/DTCZML/hazard/Landslide/trajectory_buffer_P.json"
const ROAD_BUFFER_URL_LANDSLIDE =
  VITE_DATA_URL + "/DTCZML/hazard/Landslide/road_B_P.json"
const BUILDING_BUFFER_URL_LANDSLIDE =
  VITE_DATA_URL + "/DTCZML/hazard/Landslide/building_P_A.json"
const PROFLIES_LINE_URL_LANDSLIDE =
  VITE_DATA_URL + "/DTCZML/hazard/Landslide/proflies_LINE.json"
const PROFLIES_POINT_URL_LANDSLIDE =
  VITE_DATA_URL + "/DTCZML/hazard/Landslide/proflies_POINT_1.json"

// 单页面应用数据 - 泥石流
const TRAJECTORY_BUFFER_URL_MUDSLIDE =
  VITE_DATA_URL + "/DTCZML/hazard/Mudslide/trajectory_buffer_P.json"
const ROAD_BUFFER_URL_MUDSLIDE =
  VITE_DATA_URL + "/DTCZML/hazard/Mudslide/road_B_P.json"
const BUILDING_BUFFER_URL_MUDSLIDE =
  VITE_DATA_URL + "/DTCZML/hazard/Mudslide/building_P_A.json"
const PROFLIES_LINE_URL_MUDSLIDE =
  VITE_DATA_URL + "/DTCZML/hazard/Mudslide/proflies_LINE.json"
const PROFLIES_POINT_URL_MUDSLIDE =
  VITE_DATA_URL + "/DTCZML/hazard/Mudslide/proflies_POINT_1.json"

// 漫游路径
const TWELVE_BUREAU_ROAMING =
  VITE_DATA_URL + "/DTCZML/viewPort/12局漫游路径.json"
const EIGHTTEEN_BUREAU_ROAMING =
  VITE_DATA_URL + "/DTCZML/viewPort/18局漫游路径.json"

export {
  BASE_URL,
  COOKIE_VERIFY,
  PASSWORD_LOGIN,
  CAPTCHA_URL,
  LOGOUT_URL,
  MONITOR_URL,
  WEATHER_MONITOR_URL,
  LANDSLIDE_TRACK_URL, // 滑坡轨迹数据标识
  LANDSLIDE_SIMULATION_URL, // 滑坡灾害模拟数据
  STONE_SIMULATION_URL, // 滚石模拟数据
  TRAJECTORY_BUFFER_URL, // 影响范围缓冲区，面矢量数据
  PROFLIES_LINE_URL, //分析剖面的位置
  PROFLIES_POINT_URL, //分析点的位置
  ROAD_BUFFER_URL, // 对周围道路的影响，重叠分析结果，面矢量数据
  BUILDING_BUFFER_URL, // 对周围建筑的影响，叠置分析结果，面矢量数据，其中每个面都有对应的建筑高度和轨迹叠置个数（可以分为两类，等于0和大于0）
  WATER_POLYGON_URL, // 水体数据
  TWELVE_BUREAU_ROAMING, // 十二局漫游路径
  EIGHTTEEN_BUREAU_ROAMING, // 十八局漫游路径
  TRAJECTORY_BUFFER_URL_LANDSLIDE, // 滑坡侧影响范围缓冲区，面矢量数据
  ROAD_BUFFER_URL_LANDSLIDE, // 滑坡侧对周围道路的影响，重叠分析结果，面矢量数据
  BUILDING_BUFFER_URL_LANDSLIDE, // 对周围建筑的影响，叠置分析结果，面矢量数据，其中每个面都有对应的建筑高度和轨迹叠置个数（可以分为两类，等于0和大于0
  PROFLIES_LINE_URL_LANDSLIDE, //分析剖面的位置
  PROFLIES_POINT_URL_LANDSLIDE, //分析点的位置
  TRAJECTORY_BUFFER_URL_MUDSLIDE,
  ROAD_BUFFER_URL_MUDSLIDE,
  BUILDING_BUFFER_URL_MUDSLIDE,
  MUDSLIDE_SIMULATION_URL,
  PROFLIES_LINE_URL_MUDSLIDE, //分析剖面的位置
  PROFLIES_POINT_URL_MUDSLIDE //分析点的位置
}
