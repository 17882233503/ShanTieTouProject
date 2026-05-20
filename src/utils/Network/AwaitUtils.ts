/*
 * @Author: Lincong-pro
 * @Date: 2023-06-26 15:17:59
 * @LastEditors: Lincong-pro
 * @LastEditTime: 2023-06-28 08:50:59
 * @FilePath: \tky-sfc\src\utils\Network\AwaitUtils.ts
 * @Description:
 * Copyright (c) 2023 by VGE, All Rights Reserved.
 */
/**
 * 优雅的使用await处理Promise
 * @param promise 网络请求
 * @returns [err, data]
 */
// eslint-disable-next-line prettier/prettier
export function awaitWrap<T, U = any>( promise: Promise<T>
): Promise<[U | null, T | null]> {
  return promise
    .then<[null, T]>((data: T) => [null, data])
    .catch<[U, null]>((err) => [err, null])
}
