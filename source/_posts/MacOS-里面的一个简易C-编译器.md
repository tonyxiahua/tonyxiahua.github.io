---
title: "用四行命令跑起 C++"
date: 2016-10-28 04:11:00
tags:
  - MacOS
  - C++
categories:
  - 技术
design: cpp
read_next: "CIS-22C-Labs"
headline: ["用四行命令", "跑起 C++"]
original_title: "MacOS 里面的一个简易C++编译器"
description: "从一个空文件到终端里的一行输出。最后故意漏掉一个分号，看看为什么改了代码，跑出来的却还是昨天的程序。"
updated: 2026-12-20 12:00:00
lead: "写十行代码，建工程倒要花上半天。打开 Mac 的终端，从建文件到跑起来，只要四行命令。"
feature: 3
lines: ["四行命令", "跑起 C++"]
folio: "MACOS / TERMINAL"
---

临时给人演示十来行 C++，有时候新建工程比写程序还费事。打开 Mac 的 Terminal，挑个空文件夹，一屏就能放下整个过程。

## 前两行，留个地方写字

```sh
touch code.cpp
nano code.cpp
```

第一行准备文件，第二行把它打开。其实 nano 也能新建文件，分开写的好处是能看清，从头到尾都在编辑同一个 code.cpp。

```cpp
#include <iostream>

int main() {
    std::cout << "Hello, De Anza!\n";
}
```

在 nano 里按 Ctrl + O，回车确认文件名，再按 Ctrl + X 退出。下面两行需要电脑已经装好 C++ 命令行编译工具。

## 后两行，编译一次，运行一次

```sh
g++ -o code code.cpp
./code
```

同一行出现两次 code，容易看反。带 .cpp 的是刚才写的源文件，跟在 -o 后面的是要生成的程序。下一行开头的点和斜杠告诉终端，就在当前目录找它。

正常的话，屏幕上会多出一句 **Hello, De Anza!**

## 现在，故意丢一个分号

回去把 Hello 改成 Goodbye，再把输出语句最后的分号删掉，保存，重新编译。屏幕上会出现报错。这时如果接着敲 ./code，居然还有机会看到刚才那句 Hello。

前一次编译好的文件还在。源文件已经改了，新程序却没有生成。以后边写边试，可以把最后两行接起来。

```sh
g++ -o code code.cpp && ./code
```

左边成功才会跑右边。把分号补上，这次终于可以跟 De Anza 说再见了。
