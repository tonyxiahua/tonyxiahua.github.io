---
title: "一台 MacBook，两张网卡，三段连接"
date: 2016-09-15 03:20:52
tags:
  - 网络
  - 无线
  - Wi-Fi
categories:
  - 技术
design: relay
read_next: "突破限制时长使用Wi-Fi"
headline: ["一台 MacBook，", "两张网卡，", "三段连接"]
original_title: "使用现有无线网络进行Wi-Fi二级中继方案"
description: "旅行时想到的一道小实验。让 Windows 虚拟机接管 USB 网卡，画清手机发出的数据到底绕了多远。"
updated: 2026-12-20 12:00:00
---

一次出门，MacBook 已经连上 Wi-Fi，手边还有 Android 和 iOS 设备。突然有点好奇，要是这台电脑再多一张无线网卡，一张负责接收，另一张负责把自己的网络分享出来，中间得绕多少道弯？

把实验放在自己管理、允许共享的网络里。学校、航班、旅馆的网络各有接入规则，需要给其他设备上网时先用对方提供的访客或多设备方案。

## 一张在机身里，一张插在外面

当年的桌面有点绕。主机是 MacBook，里面跑着 VirtualBox，虚拟机装的是 Windows 10。内置无线网卡留给 OS X。外面插着的那张 USB 网卡，在 VirtualBox 的 Devices 菜单里交给 Windows。

从手机往回走一遍，路线就清楚了。

```text
手机
  ↓ Wi-Fi
USB 无线网卡 · Windows
  ↓ 虚拟网卡
VirtualBox · MacBook
  ↓ 内置无线网卡
自己的路由器
```

## 每添一段，就验一段

**先看主机。** MacBook 自己能不能访问网络？这一步没通，先不用开虚拟机。

**再看 Windows。** 这时先别共享。确认虚拟机能通过虚拟网卡访问网络，同时在设备列表里看得到另一张 USB 无线网卡。少一张，回去检查 USB 归属和驱动。

**最后才轮到手机。** 在支持热点功能的系统和适配器上，把已有连接选作来源，通过无线热点分享给自己的设备。给实验网络起个和家里路由器不同的名字，设好密码，手机上就能看出到底连了哪一个。

## 为什么要多绕一圈

旧笔记用的是 Windows 当年的 Hosted Network 接口。换一台机器，驱动未必还支持那套操作。现在要做类似的共享，可以先看[微软的移动热点说明](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/use-your-windows-device-as-a-mobile-hotspot)。

如果只是想让另一台设备上网，这套组合多少有点兴师动众。拿来学网络倒刚好。拔掉 USB 网卡和断开 MacBook 的上游连接，手机上看到的现象有什么不同？画完上面那张图，应该能先猜出答案。
