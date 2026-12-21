---
title: "Bilibili Danmu in a Mac Terminal"
date: 2016-06-09 15:23:56
tags:
  - Bilibili
  - 直播
  - 弹幕
  - 科技
categories:
  - 技术
design: danmu
read_next: "AuditionTakeVoice"
original_title: "BiliBili live Danmu on Mac (OS X)"
description: "A live video in one window, a stream of comments in the other. A small Python client made a surprisingly good companion to a Mac in 2016."
updated: 2026-12-20 12:00:00
lang: "en"
---

I wanted to watch a Bilibili stream on my Mac and keep the comments somewhere I could actually read them. The video already had a window. For the comments, a few lines in Terminal would do.

Back in 2016, a lot of the tools I found assumed a Windows desktop. Then I came across [Octavian Lee’s Barrage project](https://github.com/OctavianLee/Barrage). It was a Python program with a text menu. That menu was just about all the interface I needed.

## A room number and two choices

The original setup notes fit on three lines. They belong to the version of the project I had at the time. Bilibili’s interfaces have changed since then, so I would check the project’s own instructions before trying a recent checkout.

```sh
cd path/to/Barrage
python3 -m pip install -r requirements.txt
python3 main.py
```

Option 1 asked for a room number. Once the connection was up, comments appeared as people sent them. Every five seconds the client printed another viewer count.

Option 2 tried to sign in and send comments. I had much less luck with that one. A working feed told me I could read the room. It told me very little about whether the sign-in code still worked.

## The quiet room problem

Imagine testing the client in a room where nobody has anything to say. Ten seconds go by. The cursor sits there. Did the connection drop?

This is where that slightly repetitive viewer count earns its line on the screen. Two updates have come in while you’ve been wondering. At least part of the client is still talking to the service. Try a busier room next, before spending an afternoon reinstalling Python.

A terminal also gives you a small luxury that comments flying across a video don’t. Miss a joke and you can scroll back up.
