---
title: "把 Windows 装在 MacBook 外面"
date: 2016-11-09 07:00:04
categories:
  - 技术
design: drive
read_next: "使用现有无线网络进行Wi-Fi二级中继方案"
headline: ["把 Windows 装在", " MacBook 外面"]
original_title: "Windows To Go on Macbook"
description: "2014 款 MacBook Pro，舍不得分给 Windows 的内置 SSD，还有一只 USB 3.0 盘。回看 Windows To Go 的三个关口。"
updated: 2026-12-20 12:00:00
---

偶尔得用 Windows，最舍不得的是 MacBook 里面那点 SSD 空间。想了个很合学生口袋的办法，平常让 Windows 待在书包里的 U 盘上，要用的时候再拿出来。

最早的稿子写到机器型号就断了。主角是 mid-2014 的 13 英寸 Retina MacBook Pro。把这个想法往下走，有三件事值得分开记。

## 一只盘的两种工作

安装盘负责把 Windows 送到另一块硬盘上。Windows To Go 想做的事更彻底，系统、应用和之后改过的文件都留在外接盘上。拔掉它，内置盘就不用特意给 Windows 腾出一块地方。

当时列的材料是 Windows 10 企业版镜像、制作工作区的工具和 USB 3.0 盘。写入工作区会重新分区，盘里原有的文件要先另存。旧清单里写着 32 GB，容量够装下系统是一回事，留给更新和应用的余地又是另一回事。

## 看见 EFI Boot 以后

那代 Intel Mac 开机按住 Option，可以看到启动盘选择界面。外接盘出现在这里，说明固件找到了一个启动入口。离日常能用，还隔着 Windows 能不能启动、键盘和触控板有没有反应、无线网卡认不认得这几关。

如果要写一份测试记录，我还会单独加一项。在外接系统里存个文件，正常关机，再从同一块盘启动一次，看看文件还在不在。这个动作比拍一张桌面照片更能说明问题。

## 这份清单的保质期

[微软的 Windows To Go FAQ](https://learn.microsoft.com/windows/deployment/planning/windows-to-go-frequently-asked-questions) 明确说明 Mac 不在支持范围内，Windows 10 从 2004 版起也移除了这个功能。原来的笔记没有保留整套硬件通过测试的结果。

今天把这页留着，主要是喜欢当初那个想法。一个偶尔用到的系统，最好也只在偶尔用到的时候占地方。
