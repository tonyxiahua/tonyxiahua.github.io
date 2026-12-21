---
title: "树莓派上的 Chromium，旧安装单还能用吗"
date: 2016-09-21 06:47:22
tags:
  - 树莓派
  - Linux
  - 教程
categories:
  - 技术
design: deb
read_next: "BiliBili-live-Danmu-on-Mac-OS-X"
headline: ["树莓派上的", " Chromium，", "旧安装单还能用吗"]
original_title: "为树莓派安装Chromeium"
description: "三只 deb 文件，一长串相同的版本号。几年以后再读，比下载地址更有用的是藏在文件名里的线索。"
updated: 2026-12-20 12:00:00
---

当年换浏览器的理由朴素得很。树莓派已经能开网页，偏偏想看的那几个页面用起来不顺手。于是想把 Chromium 装上去。

旧文里最占地方的是三行下载地址。把开头那一大截删掉，剩下的文件名排在一起，反倒容易看清当年装了什么。

## 把文件名从右往左读

- **chromium-browser** 是浏览器本身，旧包末尾写着 armhf。
- **chromium-browser-l10n** 放本地化资源，那一份的架构标的是 all。
- **chromium-codecs-ffmpeg-extra** 是配套的媒体编解码包，后面又出现了 armhf。

三份文件中间都夹着 45.0.2454.85。把这些名字记下来就够了。那套第三方下载里的版本太老，别再拿来当日常浏览器。

## 先问树莓派自己

在使用 APT 的 Raspberry Pi OS 上，可以先看系统版本、架构和软件源里有什么。这三行只查询信息。

```sh
cat /etc/os-release
dpkg --print-architecture
apt-cache search '^chromium'
```

在结果里挑出浏览器本体的包名，再用 `apt-cache policy 包名` 查看候选版本和来源。如果发行版仓库提供的包名就是 chromium，安装命令才是 `sudo apt install chromium`。找不到候选版本，先回去核对系统版本和软件源。

## 再打开原来那个网页

浏览器能启动，只过了第一关。当初是哪一页排版挤在一起，哪段视频播不了，就回到那一页再试一次。有声没画面和整页都卡，接下来要查的地方也不一样。

[Raspberry Pi OS 的软件包管理说明](https://www.raspberrypi.com/documentation/computers/os.html)比一串固定的安装包地址耐用得多。
