# 安装 MyJournal 2.0.0

## macOS

在「关于本机」中确认使用 Apple 芯片。最低部署目标为 macOS 12.0，实测系统为 15.6.1。此次没有 Intel 版。

1. 从[版本页面](https://github.com/truelinzifeng/MyJournal/releases/tag/v2.0.0)下载 MyJournal-2.0.0-arm64.dmg 与 SHA256SUMS.txt。镜像大小为 4,063,513 字节。在两份文件所在的目录打开终端，执行 `shasum -a 256 -c SHA256SUMS.txt`，应显示 OK。校验只用于核对文件内容，请同时确认下载来源。
2. 如果已经安装旧版，请先按 ⌘Q 退出。在访达按 ⇧⌘G，输入 `~/Documents/MyJournal/data/v1/`，复制整个 v1 到安全位置。若目录不存在，请先核实原来使用的账户与资料位置。
3. 双击 DMG，把 MyJournal 拖入「应用程序」。升级时选「替换」，无需移动日记。推出镜像后，从「应用程序」启动。如系统请求访问「文稿」，这是应用资料所在位置。
4. 在「关于」中核对 2.0.0，进入档案查看旧文、图片和批注。确认资料正常前保留备份。

应用仅为 ad hoc 临时签名，没有 Developer ID 签名或 Apple 公证。若 macOS 无法验证开发者，请先核对来源和文件。确定信任后，可在首次尝试打开后前往「系统设置 → 隐私与安全性」（旧系统为「系统偏好设置 → 安全性与隐私」），仅为这一个应用选择「仍要打开」。参阅 [Apple 说明](https://support.apple.com/zh-cn/102445)。如提示有害、损坏、文件校验不符或设备策略禁止，请停止安装。无需关闭系统安全检查。

正文、补记和批注在 entries，图片在 assets，窗口设置在 window.json。应用不提供账号、云同步或图形界面导出，本地资料没有额外加密。如开启了系统的文稿同步，请一并检查同步设置。请勿单独移动图片目录。

## Windows 11 x64

从 [v2.0.0](https://github.com/truelinzifeng/MyJournal/releases/tag/v2.0.0) 下载 `MyJournal-2.0.0-Win11-x64.msi` 和 `SHA256SUMS-Windows.txt`。在下载目录打开 PowerShell，执行以下命令，将结果与校验文件对照。

```powershell
Get-FileHash .\MyJournal-2.0.0-Win11-x64.msi -Algorithm SHA256
```

安装包和应用均未进行代码签名，Windows SmartScreen 可能提示未知发布者或阻止运行。请确认下载来源和校验值，若校验不符或设备策略禁止安装，请停止操作。无需关闭系统安全保护。

双击 MSI，按中文向导为当前账户安装，从开始菜单打开 MyJournal。运行需要 Microsoft Edge WebView2 Runtime，缺少时可从 [Microsoft 官网](https://developer.microsoft.com/microsoft-edge/webview2/) 获取。按 Ctrl+Shift+0 切换专注居中与还原，按 Ctrl+Q 退出。

升级前请退出应用，在资源管理器地址栏输入 `%LOCALAPPDATA%\MyJournalData\v1`，备份整个 v1 文件夹。entries 保存正文和批注，assets 保存图片，window.json 保存窗口状态。数据只保存在本机，没有额外加密。使用同一 Windows 账户运行新版 MSI，升级后核对旧文、图片与批注。卸载程序会保留日记目录。
