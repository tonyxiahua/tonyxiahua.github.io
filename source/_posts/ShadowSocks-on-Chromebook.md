---
title: "Chromebook 上的两种代理，差在哪一层？"
date: 2017-01-13 20:10:57
tags:
  - Chromebook
  - ShadowSocks
categories:
  - 技术
design: proxy
read_next: "Chromebook-Pixel-2013-Developer-Mode"
headline: ["Chromebook 上的", "两种代理，", "差在哪一层？"]
original_title: "ShadowSocks on Chromebook"
description: "一篇 2017 年转载的重读笔记。Chrome 里的情景模式、Linux 里的客户端，和那个反复出现的本机地址。"
updated: 2026-12-20 12:00:00
---

这篇最初转载自 zhyi828 的《Shadowsocks on Chromebook》（原站已无法访问）。当年文章把两种办法并排写，读到一半很容易弄混。明明已经装了客户端，为什么浏览器里还有一套设置？

重新整理时把旧的下载和规则地址收起来，保留原文里最值得画出来的两条路径。

## 一条路经过 Linux

当年有人在 Chromebook 上用 Crouton 跑 Linux，把 Shadowsocks 客户端放在那个环境里。浏览器仍然留在 ChromeOS 一侧。两边怎么接上，正是教程里反复提到本机地址和端口的原因。

这里的 127.0.0.1 指向当前网络环境里的本机。读旧教程时，看到这个数字，可以先在纸上圈出到底是哪一个进程在用它。换成有独立网络环境的虚拟机或容器，照抄这个地址未必还能找到原来的服务。

## 另一条路留在 Chrome 里

原文的第二种选择是当年的 [Shadowsocks Chrome App](https://github.com/shadowsocks/shadowsocks-chromeapp)。客户端换了地方，浏览器里选用哪种代理情景，仍然是另一件事。原文里出现的 SwitchyOmega 负责后面这一部分。

一边负责提供服务，另一边决定哪些请求交给它。想明白这个分工，再回去看两段旧文，就不会把两个软件当作同一个东西装了两遍。

## 留下出处

Chrome App 和普通扩展在当时就有区别，后来平台支持也发生了变化，可以参阅 [Chrome 的旧应用文档](https://developer.chrome.com/docs/apps/manifest/requirements)。这页按 2017 年的背景保留，不能当作今天的安装清单。

原文还特别感谢了 Unee Wang 和 Zohead。连同开头的转载出处，一起留在这里。
