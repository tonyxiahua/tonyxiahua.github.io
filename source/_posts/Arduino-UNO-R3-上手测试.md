---
title: "打开 Arduino 套件，先让一盏灯闪起来"
date: 2016-07-29 21:59:10
tags:
  - 单片机
  - 研究
  - 技术
categories:
  - 技术
design: blink
read_next: "Arduino-Basic-Connections"
headline: ["打开 Arduino 套件，", "先让一盏灯闪起来"]
original_title: "Arduino UNO R3 上手测试"
description: "NFC 卡、摇杆、喇叭堆了一桌子。把它们先放回袋子里，只留一块 UNO R3 和一根 USB 线。"
updated: 2026-12-20 12:00:00
---

收到 Starter Kit 的时候，连怎么开机都没弄明白。NFC 卡认识，摇杆也认识，剩下好些小袋子，光看外形完全猜不出是干什么用的。翻出一根方口 USB-B 线，顺着插头找，才找到这次的主角。

之前玩树莓派，习惯了给它接屏幕、键盘，等它进桌面。对着 UNO R3 等，等多久也等不来一个桌面。

## 先分清两盏灯

接上 USB，电源灯亮，只能说明板子得了电。旁边标着 L 的那一盏才好玩，它能告诉你刚才写的程序有没有真的跑起来。

我当年用的是 OS X El Capitan 10.11.5，旧文大半篇都在和驱动较劲。今天再看，先拿一根能传数据的线，在 Arduino IDE 里选择 Arduino Uno 和对应端口。拔掉板子看哪个端口消失，再插上看哪个回来。别为了装一份来路不明的旧驱动去关系统保护。

## 把 Blink 改得一眼就认得出来

打开 IDE 的示例，找到 Basics 里的 Blink。先别忙着上传。板子上原本就可能有个会闪的程序，原样再传一次，怎么知道闪的是哪一份？

把亮灯的时间缩短，熄灯的时间拉长，改成下面这样。

```cpp
void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH);
  delay(100);
  digitalWrite(LED_BUILTIN, LOW);
  delay(900);
}
```

选好端口，点上传。现在一秒钟里，灯只亮十分之一秒。再把 100 和 900 对调，它就变成偶尔眨一下眼。两段程序加起来只差两个数，站远一点也看得出区别。

## 再打开第二个袋子

接下来想试摇杆，可以先只读一个方向，把读到的数字送到串口监视器。推到左边，松手，推到右边，看三次读数。等数字真的跟着手走，再让它控制刚才那盏灯的快慢。

这样一来，盒子里几十个零件，今天用两个就有得玩了。

[Arduino 官方 Blink 示例](https://docs.arduino.cc/tutorials/uno-rev3/Blink) · [桌边的接线图册](/2016/10/26/Arduino-Basic-Connections/)
