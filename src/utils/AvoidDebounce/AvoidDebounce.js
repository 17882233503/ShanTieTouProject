/*
 * @Author: Guo yongxin
 * @Date: 2022-08-03 14:23:26
 * @LastEditTime: 2023-03-13 16:52:46
 * @LastEditors: Lincong-pro
 * @Description: Avoid Debounce Process Function.
 * @FilePath: \geoproject2.0\src\utils\AvoidDebounce\AvoidDebounce.js
 */

/**
 * @description: Avoid Debounce Process Function.
 * @author: LMW, Guo yongxin
 * @param {Function} fn
 * @param {Number} t
 * @returns {Function} callback
 */
export const AvoidDebounce = (fn, t) => {
  let delay = t || 500
  let timer
  return function () {
    let args = arguments
    if (timer) {
      clearTimeout(timer)
    }
    timer = setTimeout(() => {
      timer = null
      fn.apply(this, args)
    }, delay)
  }
}
