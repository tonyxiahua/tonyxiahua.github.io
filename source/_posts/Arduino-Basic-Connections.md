---
title: "Arduino 接线图，摊开来查"
date: 2016-10-26 07:04:51
tags:
  - Arduino
  - 单片机
categories:
  - 技术
design: abc
read_next: "Audi-B6-A4-彩色中控屏幕"
headline: ["Arduino 接线图，", "摊开来查"]
original_title: "Arduino Basic Connections"
description: "把 Pighixxx 的图册按原印页码排好。从一颗按钮到一块液晶屏，还有最容易临时忘掉的电阻色环。"
updated: 2026-12-20 12:00:00
---

找一张数码管接线图的时候，最怕翻了十几屏，才发现自己找的是另外一种数码管。这里把 Pighixxx 的 *Arduino Basic Connections* 重新排了一遍。图上的浅灰色大字就是页码，点开任意一张都能看原图。

## 先找按钮，再看输出

桌上要是只有按钮和一盏灯，从图 01 开始就够了。先用手指沿着线走一遍，按下和松开时，输入端各接到了哪里？再看下一张，换一个能感受光线的元件，读到的值会怎么变化？

![封面 · Arduino Basic Connections](/images/arduino_basic_connections/1.jpg)
![图 01 · 开关、按钮和电位器](/images/arduino_basic_connections/2.jpg)
![图 02 · 光敏元件与输入电路](/images/arduino_basic_connections/3.jpg)

图 03 到 07 放在一起看，最有意思的是控制信号和负载各走哪条线。遇到继电器或电机，先认清型号、供电和驱动部分。旧图只用来读电路，入门实验留在低压范围内。

![图 03 · 继电器和触点](/images/arduino_basic_connections/4.jpg)
![图 04 · 扬声器与灯泡](/images/arduino_basic_connections/5.jpg)
![图 05 · 电机与开关电路](/images/arduino_basic_connections/6.jpg)
![图 06 · 驱动与保护器件](/images/arduino_basic_connections/7.jpg)
![图 07 · 蜂鸣器](/images/arduino_basic_connections/8.jpg)

## 数码管和液晶屏

这几张原来在文件夹里的顺序有点乱。先看单个数字怎么亮，再看四个数字怎么轮流亮，最后才轮到驱动芯片。到了字符屏，可以对比图 11 和 12，数一数从开发板那边过来的信号线少了几根。

![图 08 · 单个数码管的段位](/images/arduino_basic_connections/11.jpg)
![图 09 · 四位数码管与按键矩阵](/images/arduino_basic_connections/12.jpg)
![图 10 · 数码管驱动芯片](/images/arduino_basic_connections/9.jpg)
![图 11 · 字符液晶屏并行接线](/images/arduino_basic_connections/10.jpg)
![图 12 · 字符屏与移位寄存器](/images/arduino_basic_connections/13.jpg)
![图 13 · 两种显示模块的引脚](/images/arduino_basic_connections/14.jpg)

## 从转动到通信

剩下这几张要和手里的器件对照着看。外形很像的插座，第一脚的位置未必相同。把插座开口朝向和图上的标记对齐，再开始数脚位。

![图 14 · 步进电机驱动](/images/arduino_basic_connections/15.jpg)
![图 15 · 图形液晶屏](/images/arduino_basic_connections/16.jpg)
![图 16 · 定时和脉冲电路](/images/arduino_basic_connections/17.jpg)
![图 17 · 存储卡接口](/images/arduino_basic_connections/18.jpg)
![图 18 · 串行通信接口](/images/arduino_basic_connections/19.jpg)

## 最值得单独印的一页

电阻混到一个袋子里，迟早要翻这一张。拿常见的四色环举例，棕、黑、红、金，前两位合起来是 10，红色表示乘 100，算下来就是 1 kΩ。最后的金色标的是允许偏差。

![附页 · 电阻色环速查](/images/arduino_basic_connections/20.jpg)

全套插图来自 [Pighixxx](https://www.pighixxx.com/)，原图上的署名和标记都保留着。刚拆开套件的话，可以先从 [UNO R3 上那盏小灯](/2016/07/29/Arduino-UNO-R3-上手测试/)玩起。
