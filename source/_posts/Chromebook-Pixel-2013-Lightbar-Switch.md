---
title: "把 Chromebook 顶盖上的灯关掉"
date: 2017-01-06 09:54:13
tags:
  - Pixel
  - ChromeOS
categories:
  - 技术
design: pixel
read_next: "HP-Veer-Project-Fi-枯木逢春"
headline: ["把 Chromebook", " 顶盖上的灯关掉"]
original_title: "Chromebook Pixel 2013 Lightbar Switch"
description: "Pixel 2013 那条彩色灯带，合上电脑看得最清楚。想让它安静一会儿，先把开和关两条命令放在一起。"
updated: 2026-12-20 12:00:00
---

Chromebook Pixel 上有个很有意思的细节。机器最容易让人认出来的那一部分，偏偏朝着坐在你对面的人。屏幕背后那一横，Google 的几种颜色排得整整齐齐。

最早这篇只有一个题目，Lightbar Switch。给它补一个开关，最好连怎么开回来也一起写下。

## 要找的是哪一盏灯

这里说的是 2013 款 Pixel 顶盖上的 lightbar。屏幕背光、键盘背光各有自己的控制，调暗屏幕的时候别盯着顶盖等。

下面是旧版 ChromeOS 开发环境里的记录。只适合已经在自己机器上启用开发者模式、并且带有相应 ectool 的环境。切换模式会清除本地数据，还会改变启动保护，光为关一盏灯不值得这么折腾。

## 开和关，分开试

在那套环境里，Ctrl + Alt + T 打开 Crosh，进入 `shell` 后，先查看本机工具支持的命令。确认有 lightbar 这一项，再看这两行。

关掉灯带用这一行。

```sh
sudo ectool lightbar off
```

需要重新点亮时用另一行。

```sh
sudo ectool lightbar on
```

这两条在 [Chromium EC 工具的源码](https://chromium.googlesource.com/chromiumos/platform/ec/%2B/refs/heads/firmware-brya-14505.534.B-main/util/ectool.cc) 里分别有对应的开关命令。具体固件会不会在唤醒后接管灯带，还得看手上那台机器。

有个很省事的观察办法，把电脑背面朝着一面镜子。这样敲下回车的那一刻，终于能从正面看见这台电脑最出名的那一横了。
