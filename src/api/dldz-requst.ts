/*
 * @Author: Lincong-pro
 * @Date: 2023-03-10 12:00:58
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-03-28 09:08:27
 * @FilePath: \geoproject2.0\src\api\dldz-requst.ts
 * @Description: 具体的请求函数
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */

import { PASSWORD_LOGIN, COOKIE_VERIFY, CAPTCHA_URL, LOGOUT_URL } from "./url"
import { request } from "@/utils/NetWork/Request"
// import { User } from './types';

/**
 * @description: cookie验证
 * @return {Promise}
 */
export function cookieVerify() {
  return request({
    url: COOKIE_VERIFY,
    method: "POST"
  })
}

/**
 * @description: 用户退出登陆
 * @return {Promise}
 */
export function logout() {
  return request({
    url: LOGOUT_URL,
    method: "POST"
  })
}

/**
 * @description: 用于密码登录
 * @param {FormData} formData
 * @param {string} uuid 用于判断redis中的缓存是否过期
 * @return {Promise}
 */
export function passwordLogin(formData: FormData, uuid: string) {
  formData.append("uuid", uuid)
  return request({
    url: PASSWORD_LOGIN,
    data: formData,
    headers: {
      "Content-Type": "multipart/form-data"
    },
    method: "POST"
  })
}

/**
 * 获取验证码
 * @returns {Promise}
 */
export function getCode() {
  return request({
    url: CAPTCHA_URL,
    method: "GET"
  })
}

export function test() {
  document.cookie =
    "CRBIMSSOJWT=eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiI0MTYxNDciLCJpYXQiOjE2ODUzNDE5NDgsImlzcyI6Imh0dHA6Ly9yOTM1MzUiLCJleHAiOjE2ODUzNDU1NDgsInB0Q29kZSI6IlBUMDAxIiwicHRUeXBlIjoiMSIsInZlcnNpb24iOiJ2MS4xIn0.viFKp5OANFmjKawez6jKtgdgcj5RxA9RMRLQJsWuElfGZH_-VoyOWH031h5PZHTZrglFPz0wl67FnurkcfMVmnDWvgOHyZljqvKxbZNyGQ2vCwxOvTBQM2KGVmv2KNN1PaAdMAxb4E500nn_btDi3cakuOSSY51B2sjnpDA6jeroe080Wm3ldzSgJBQR1iSSlTUoejrLTVgTcEslDmpMMohwvsmi30RTkTlX9DkdIkNODFHwL9TvMujtWsk5tl-hFr4BrtbKEm6TggUNtgxmrE3SnBYgw9NEYbdwV97iyzfGa5kB0sqRcVHe7yu9XeRcQeQDWHJunTka782QA_VFyw"

  return request({
    url: "/tky/czzqdst/apiLook/zhzs/zhyjxy/mqttEarthquake/listAll?tkappid=10001",
    method: "GET"
  })
}
