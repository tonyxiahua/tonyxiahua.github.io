---
title: "在 Audition 里，听一听正中间"
date: 2016-10-21 21:17:02
tags:
  - 后期处理
  - Audition
  - Adobe
categories:
  - 技术
design: stereo
read_next: "Arduino-UNO-R3-上手测试"
headline: ["在 Audition 里，", "听一听正中间"]
original_title: "Audition 消除伴奏获取人声的办法"
description: "一首歌里，人声、底鼓和贝斯可能站在同一个位置。先截一小段副歌，听听提取中置声道究竟留下了谁。"
updated: 2026-12-20 12:00:00
---

找不到清唱版，手里偏偏只有一首已经混好的立体声。打开 Adobe Audition，先别急着把整首歌扔进去处理。挑十秒钟，最好前半句只有主唱，后半句鼓和伴唱一起进来。

## 人声站在哪里

戴上耳机听原曲。主唱像是站在正中间，两把吉他一左一右。Audition 的 Center Channel Extractor 能根据左右声道的关系，突出听起来在中间的部分。问题在于，乐队里想站中间的可不只主唱。

## 同一段听三次

1. **先听原曲。** 留意一句歌词结尾的气声，再找一个很清楚的鼓点。把这两个小地方记住。
2. **打开效果。** 在 Effects 里进入 Stereo Imagery，选择 Center Channel Extractor。选择提取人声的预设，打开预览，听刚才那个鼓点还在不在。
3. **来回切换。** 一边调提取范围，一边旁通效果做对照。尽量把两边听起来的音量调近，别让更响的那个版本占便宜。

## 留一点伴奏也可以

如果鼓声小下去了，歌词最后那个“丝”也没了，或者人声开始像隔着水说话，往回收一点。拿来听咬字，留一点贝斯也许没什么关系。要放进另一首曲子里，残留的鼓点可就会跟新节奏打架。

满意后再把效果用到副本上，原曲留着。下次换一首歌，先找那十秒钟，往往比记住上一首歌的参数快。

[Adobe 关于立体声声像效果的说明](https://helpx.adobe.com/audition/desktop/effects-reference/stereo-imagery-effects.html)
