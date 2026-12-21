---
title: "第一次把 Irvine32 链接起来"
date: 2016-11-20 23:33:37
tags:
  - Assembly
  - Environment
categories:
  - 技术
design: asm
read_next: "Windows-10-Chinese-Display-Error-Fix"
headline: ["第一次", "把 Irvine32 ", "链接起来"]
original_title: "Kip Irvine Developing Environment Setup"
description: "Visual Studio 2015 和第七版汇编教材。找不到 .inc 和找不到 .lib，看起来很像，出错的却是两道不同的工序。"
updated: 2026-12-20 12:00:00
---

刚开始学汇编，程序还没写几句，先得学会读一屏英文报错。我用的是 Kip Irvine 的 *Assembly Language for x86 Processors* 第七版，课堂环境是 Visual Studio 2015，这里只讲当时的 32 位练习。

## 把第一份能跑的工程留下

当年教程把示例装在 `C:\Irvine`，工程里的不少路径跟着这个目录走。拿到配套文件，先打开老师给的 32 位示例工程，确认目标平台为 Win32 或 x86，原样构建一次。第一份能跑的工程，值得单独留一份。

再复制一份做练习。下面这几行要放在已经配好 Irvine32 的工程里。

```asm
INCLUDE Irvine32.inc
.code
main PROC
    mov eax, 42
    call WriteDec
    call Crlf
    exit
main ENDP
END main
```

让窗口里只出现一个 42。把数字改成 43，重新构建。如果输出跟着变了，就知道刚才打开的源文件和运行的程序是同一份。

## 看错误发生在哪一步

**打不开 Irvine32.inc**　汇编器连声明都还没读到。先检查文件在不在，再看包含目录是不是仍指向另一台机器上的路径。

**找不到 Irvine32.lib**　前面可能已经顺利生成了目标文件，接下来是链接器在找库。查库目录、附加依赖项和目标平台，这时反复改 mov 那一行没有用。

## 教材旁边的书签

旧版教材的 ISBN 是 0133769402，还有一段[当年的演示视频](https://www.youtube.com/watch?v=9e1ER2o83N0)。用不同版本的 Visual Studio 时，从 [Irvine 的配套资料](https://asmirvine.com/)找对应的示例工程，别拿十年前的安装路径和新界面逐项对照。
