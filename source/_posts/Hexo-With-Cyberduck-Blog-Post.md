---
title: "以前写完一篇博客，还得打开两个窗口"
date: 2016-11-22 23:02:47
categories:
  - 技术
design: windows
read_next: "HttpDoser-Python-文件下载"
headline: ["以前写完一篇博客，", "还得打开两个窗口"]
original_title: "Hexo With Cyberduck Blog Post"
description: "左边是 Cyberduck，右边是 PuTTY。一个看网页放到了哪里，另一个看服务器到底在读哪一份。"
updated: 2026-12-20 12:00:00
---

这篇发出去的时候，博客还住在自己的 Linux 服务器上。写完文章按下保存，读者那边可不会跟着多出一个字。中间还隔着两个窗口。

## 左边，把文件放上去

在本地生成一次 Hexo 站点，先从 public 里点开刚写的那篇。拿这篇自己做例子，它在日期目录下面，最后一层叫 Hexo-With-Cyberduck-Blog-Post，里面才是 index.html。

打开 Cyberduck，用 SFTP 连上主机。第一次连接时，要用服务商控制台等可信渠道给出的[主机指纹](https://docs.cyberduck.io/protocols/sftp/)核对弹窗。确认远端的站点根目录，再把 public **里面的内容**放进去。

多套一层 public，最有趣的情况就来了。明明看着传输进度跑完了，刷新首页，还是昨天那一篇。

## 右边，看服务器收到了什么

在 Windows 上用 PuTTY 建立 SSH 会话。先看自己在哪个目录，再确认文件更新时间。下面的相对路径以站点根目录为起点。

```sh
pwd
ls -l index.html
ls -l 2016/11/22/Hexo-With-Cyberduck-Blog-Post/
```

如果首页更新了，点进文章却找不到，先看右边那一串目录。文章打开了，只有图不见，再把图片地址和上传的文件名逐字对照。一个大写字母就够人来回切好几次窗口。

## 两年以后

后来[转学那年搬到 GitHub Pages](/2018/08/07/新的博客主题/)，日常发文章用不着这两个窗口了。倒是最后那个小检查还值得留着。把新文章的地址直接贴进一个空白窗口，从站外走一遍，看看别人到底能读到什么。
