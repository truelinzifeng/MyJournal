# MyJournal 2.0.0「晓界」

**写给今天，留给以后。**

过去几年只写了几篇，也可以一篇接着一篇读。进入档案，单击有记录的日期，再按 ← 或 →。翻篇会跳过空日，跨越月份和年份。两篇相隔超过一个自然月时，右下角显示目的日期。点进正文或搜索框后，方向键恢复移动光标。

本次修复长文和图片把正文撑出窗口、末段无法读到的问题。正文独立滚动，日历与检索栏留在原位。新图标「晓界」以晨星、日轮和山脊呼应凌晨四点的日界线。

### macOS

MyJournal-2.0.0-arm64.dmg 为 Apple 芯片构建，4,063,513 字节。最低部署目标为 macOS 12.0，实测 macOS 15.6.1。无 Intel 构建。应用为 ad hoc 临时签名，无 Developer ID，未公证，首次启动可能受阻。

升级前退出并备份整个 `~/Documents/MyJournal/data/v1/`。将应用拖入「应用程序」并选择「替换」。已用虚构资料测试 1.4.1 覆盖到 2.0.0。详见[安装指南](https://github.com/truelinzifeng/MyJournal/blob/main/INSTALL.md)。

SHA-256 为 `10932fe6d55145ffc2e5fa7f1010f38aba8f2806c8e7febfe9c3db047222b880`。

### Windows 11 x64

[下载 Windows 安装包](https://github.com/truelinzifeng/MyJournal/releases/download/v2.0.0/MyJournal-2.0.0-Win11-x64.msi)（3,403,776 字节） · [SHA-256 校验文件](https://github.com/truelinzifeng/MyJournal/releases/download/v2.0.0/SHA256SUMS-Windows.txt)

保留原生标题栏，移除左上角菜单栏，调整默认窗口比例。Ctrl+Shift+0 切换专注居中，Ctrl+Q 退出。应用需要 WebView2，MSI 和应用均未签名，SmartScreen 可能提示未知发布者。

退出后备份整个 `%LOCALAPPDATA%\MyJournalData\v1` 文件夹，再双击 MSI，按向导安装。详见[安装和备份指南](https://github.com/truelinzifeng/MyJournal/blob/main/INSTALL.md)。

SHA-256 为 `9242e29acabd258cb66ed38a4b49a553a1c670945c4d2c2480c2cc2048cb7816`。
