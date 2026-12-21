---
title: "Windows 10 里，为什么只有这个软件是乱码"
date: 2016-11-22 05:25:13
tags:
  - Windows
  - 故障
categories:
  - 技术
design: encoding
read_next: "Windows-To-Go-on-Macbook"
headline: ["Windows 10 里，", "为什么只有", "这个软件是乱码"]
original_title: "Windows 10 Chinese Display Error Fix"
description: "网页上的中文好好的，打开一个老程序，菜单就变成了天书。把原来的八张截图分成两条设置路径。"
updated: 2026-12-20 12:00:00
---

浏览器里能读中文，复制到记事本里也能读。偏偏双击一个老软件，菜单、对话框、安装向导全变成了奇怪的符号。第一反应是去装中文语言包，点进去才发现，中文早就在列表里了。

## 先挑一句有问题的文字

要是只有某个老程序的菜单出了问题，可以先看非 Unicode 程序使用的系统区域设置。要是只有手里这一份文本在编辑器里读不通，先用副本试试按原编码重新打开。两种情况长得很像，动手的地方却差得很远。

## 路径一，旧程序怎样读文字

这是旧版 Windows 10 的控制面板。在 Clock, Language, and Region 里打开 Region。第一页管日期和数字格式，我们要找的是后面的 Administrative。

![从控制面板进入时钟、语言和区域](/images/WindowsLanguageSetting/1.jpg)
![在区域设置入口打开 Region](/images/WindowsLanguageSetting/2.png)
![Region 窗口默认显示格式设置](/images/WindowsLanguageSetting/3.png)
![切到 Administrative，找到非 Unicode 程序的语言](/images/WindowsLanguageSetting/4.png)

记下原来的选项，再打开 Change system locale。按软件原来使用的语言选择相应区域，保存工作，按系统提示重启。这个选项会影响其他旧程序，改完记得把平时用的那几个也打开看一眼。

![当前系统区域设置](/images/WindowsLanguageSetting/5.png)
![从列表中选择程序所用的语言区域](/images/WindowsLanguageSetting/6.png)

## 路径二，给自己添加一门语言

如果需要的是输入中文，或者想换界面语言，再回到 Language 页面找 Add a language。用这条路径添加语言，和给一个旧程序指定默认编码是两件事。

![在控制面板中搜索 Language](/images/WindowsLanguageSetting/7.png)
![语言偏好列表里的添加语言入口](/images/WindowsLanguageSetting/8.png)

最后还是打开最初那个软件，找回同一句菜单文字。它读得通，才算修到了地方。

[Microsoft 对 SystemLocale 的说明](https://learn.microsoft.com/en-us/windows-hardware/customize/desktop/unattend/microsoft-windows-international-core-systemlocale)
