/*
 * @Author: Lincong-pro
 * @Date: 2023-12-14 22:43:12
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-12-14 22:43:56
 * @FilePath: \Component\src\utils\AvoidDebounce\Date.js
 * @Description:
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */
Date.prototype.format = function () {
  const year = this.getFullYear()
  const month = (this.getMonth() + 1).toString().padStart(2, "0")
  const day = this.getDate().toString().padStart(2, "0")

  return `${year}-${month}-${day}`
}
