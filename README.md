# 泡泡休息时间 · Yoyo bubbles

给小朋友（以及陪玩的大人）的一块深蓝色全屏泡泡乐园：每轻触一次，屏幕上就冒出一个彩色泡泡或一条小鱼；先设好这次看几分钟，到点自动收尾，并播放一段温柔的提示音。

A full-screen deep-blue bubble garden: every tap pops a colorful bubble or a swimming fish. Pick a play time (1–15 minutes), then a gentle reminder plays when it is over. Client-only — no network, no upload.

## 安装

```bash
dsh plugin add @zhangxij/dsh-yoyo-bubbles
```

装完重启 DSH，界面右下角会出现一个泡泡按钮，点它进入乐园。

## 它做什么

- **入口**：`shell.overlay` 里的一个圆形泡泡按钮，不占用侧边栏和主区。
- **玩**：进入后是深蓝色全屏画面，点一下（或按任意键）就生成一个泡泡或一条小鱼，它们会自己飘走、游走，最多同时 48 个。
- **计时**：`每次看几分钟` 可调 1–15 分钟（默认 2 分钟）。**第一次触碰才开始计时**，所以孩子还在犹豫时不计时。
- **到点**：画面蒙上一层柔光，播放 `最后的提示音`，播完自动回到入口。可选项有三种：
  - 温柔语音（内置一段「悠悠宝贝，已经 N 分钟了，休息休息再来看吧」的中文语音，不依赖系统朗读者）；
  - 轻柔铃声（本地合成的和弦，很短）；
  - 自定义录音（自己选一个 MP3 / WAV，≤ 1.5 MB，可以试听）。
- **设置**：只有计时开始前才开放，避免中途改时长；里面有 `恢复默认`。
- **退出**：右上角关闭按钮，或 **长按 Esc 约 1.4 秒**。轻按 Esc 不会直接退出，防止小孩误触键盘打断。

## 数据在哪

这个插件**没有宿主侧数据目录**，所以没有「环境变量 → 仓库内 data/ → 用户目录」这套路径要走；它也不写 `node_modules`、不写仓库里的 `data/`、不碰用户目录。

唯一的持久化是浏览器里的一条设置记录：

| 存什么 | 位置 | 说明 |
|---|---|---|
| 时长 / 提示音类型 / 自定义录音 | 浏览器 `localStorage`，键 `yoyo-bubbles:settings:v1` | 自定义录音以 data URL 存在同一个键里，≤ 1.5 MB |

重置：在设置里点 `恢复默认`，或清掉这个 localStorage 键。删掉 DSH 的浏览器数据同样会重置。

`seed.js` 只是客户端默认设置的参考副本（供工具 / 人工核对），宿主侧不会种任何数据。

## 隐私与权限

- **不联网**：没有 `fetch` / XHR / WebSocket / 上报，也不加载任何远程资源；提醒音频和图标都随包内置。
- **不注册 HTTP 路由**：宿主侧 `index.js` 是空实现，没有 `ctx.webServer.register`，因此不存在需要 DSH 访问检查的接口。
- **不读麦克风、不录屏、不读其它插件数据**；自定义录音是你手动选的文件，只在本地解码。
- **提示音只在本机播放**：优先用 Web Audio 解码内置音频；内置音频不可用时，才退回系统的中文语音合成（`speechSynthesis`），同样不联网。
- 写的只有上面那一条 `localStorage` 键。

## 已知限制

- 只支持 Web 端渲染（`dsh.client.platform` 为 `web`）：在 DSH 的 Web / 桌面界面里可用，纯 CLI 会话里没有界面入口。
- 设置跟着**浏览器存储**走：换浏览器、换 DSH 端口（origin 变了）或清理缓存后，时长和自定义录音会回到默认。
- 自定义录音上限 1.5 MB，超了会提示换短一点的；解码不了会提示换 MP3 / WAV。
- 语音提示依赖浏览器允许自动播放：第一次交互（进入乐园、点设置）会顺带解锁音频，若浏览器仍拦截则只剩静音。
- 计时用 `setTimeout`，标签页被系统挂起时可能比设定值晚一点结束。
- 时长只支持 1–15 分钟的整数分钟，没有「无限玩」模式。

## 截图

实机截图放在 `docs/screenshots/`，清单见 [`screenshots.json`](./screenshots.json)。截图用真实界面截取，不放设计稿。

![泡泡乐园实机截图：深蓝背景上的彩色小鱼与泡泡，右下角是沙漏计时](./docs/screenshots/02-garden.jpg)

![设置面板实机截图：时长 2 分钟、三种提示音、恢复默认与完成按钮](./docs/screenshots/03-settings.jpg)

入口按钮（右下角圆形泡泡）在输入框右侧，见 [`01-launcher.jpg`](./docs/screenshots/01-launcher.jpg)。

## 开发

```bash
npm run check          # node --check index.js client.js seed.js
npm pack --dry-run     # 文件清单，应与 package.json 的 files 一致
```

`client.js` 是产物：两段提醒音频以 base64 内联在里面（由构建脚本从 `assets/*.mp3` 注入）。改界面逻辑请改生成源后重新生成，不要直接手改产物。

## 许可

[MIT](./LICENSE)
