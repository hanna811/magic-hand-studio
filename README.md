# Magic Hand Studio ✳

基于 MediaPipe 的轻量级无接触式人机交互系统。面向人工智能课程项目：从视觉感知、手势识别到操作意图判断与交互执行。七个模块均运行在网页内，不控制 Mac 系统或其他应用。

## Mac 快速启动

1. 解压项目，打开终端，输入 `cd `（保留空格），将项目文件夹拖入终端，再回车。
2. 运行 `python3 -m http.server 8000`（如果提示 python3 不存在，请先安装 Python 3；也可通过 GitHub Pages 的 HTTPS 网站运行）。
3. 在 Chrome 打开 http://localhost:8000 ，点击「开启摄像头」，允许摄像头权限。
4. 第一次运行需网络访问 jsDelivr 和 Google 模型下载地址。推理在浏览器本地执行，摄像头视频不上传；没有付费 API 或 GPU 要求。
5. 普通演示模块可点击「手动激活」或张开手掌约 0.2 秒（65% 置信度）激活，握拳或点击按钮锁定。普通模块间切换保留激活状态；进入 Magic Lab 时恢复严格的 D 组参数，实验模式禁用手动激活。结束时点击停止摄像头。关闭终端服务器用 Control+C。

## 七个模块

- **Magic Vision**：实时视频、21 个手部关键点、七种手势、置信度、推理耗时和识别帧率。
- **Magic Presenter**：内置示例幻灯片，拇指向上/下翻页；剪刀手尝试全屏（浏览器可能要求真实点击）。
- **Magic Canvas**：手指捏合绘图，松开停笔，可选颜色、清空、PNG 下载；鼠标也可操作。
- **Magic Music**：选择自有本地音频文件；剪刀手播放/暂停，拇指上下切歌，食指向上增加音量，拇指与食指捏合降低音量。首次播放可能需真实点击。
- **Magic Playground**：接星星游戏，移动手掌控制篮子，支持鼠标。
- **Magic Lab**：真实摄像头试验、四组策略、条件标签、成功率、误触率、延迟与 CSV 下载。数据在网页内存中，刷新或关闭前务必导出。

- **Magic FX**：独立实时手势特效、骨架开关、局部光效和本地照片保存。无需激活；握拳清除。

## V1.2 体验更新

Music 内置三首原创程序合成 WAV 示例（非第三方歌曲），可直接播放或导入个人音频。捏合通过关键点距离、持续时间和释放迟滞判断，不需要 ILoveYou 分类。Magic FX 使用 Canvas 叠加特效，不做人脸识别、不上传视频，不改变 Magic Lab 的实验策略；照片需主动保存。

## 架构

`index.html + style.css` 界面 → `src/app.mjs` 摄像头/MediaPipe/应用分发/实验记录 → `src/engine.mjs` 纯逻辑状态机及指标 → `tests/` 自动化与合成输入实验 → `results/` 可复现结果。

A: 无过滤，每个有效类别帧直接触发；B: 置信度 ≥ 0.80；C: B + 持续350ms + 650ms冷却 + 同手势锁存（松开或切换才可重触发）；D: C + 张掌激活、握拳锁定。A/B 故意保留逐帧触发作为朴素基线，不建议用于实际控制。

## 实验与复现

安装 Node.js 18+ 后，在项目根目录执行 `npm test`（14 项逻辑单元测试）及 `npm run experiment`（120 条固定种子合成序列 × 4 组，共480试次，不需要 npm install）。注意：合成序列是人为构造的模型输出，不是实际摄像头识别数据，不能据此断言识别准确率、真实误触率或设备帧率。详见 [实验说明](docs/EXPERIMENT.md)。

真实实验使用 Magic Lab：开摄像头，选择策略、目标和环境，点击开始，按目标进行3秒试验；每个条件重复多次并导出 CSV。D 组记录初始激活状态。试验延迟是从点击开始到正确指令触发，包含人反应时间，与合成实验的信号起点延迟不同，不能直接混合比较。

## 发布 GitHub

创建空仓库（建议 private），将本目录内容上传到仓库根目录，不要上传个人照片、音频和含身份信息的实测数据。若希望在线演示，可在合适的公开仓库中通过 Settings → Pages → Deploy from a branch → main / root 发布（公开前确认无个人信息）。GitHub Pages 使用 HTTPS，支持摄像头权限；仍需连接外部模型 CDN。

## 技术来源

- MediaPipe Gesture Recognizer 文档：https://ai.google.dev/edge/mediapipe/solutions/vision/gesture_recognizer/web_js
- MediaPipe：https://github.com/google-ai-edge/mediapipe （Apache-2.0，第三方模型与依赖各自条款适用）
- Web Camera API：https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia

本项目未重新训练 MediaPipe 模型；自建部分为交互应用、手势门控状态机、实验设计和统计导出。首次实际运行需验证浏览器及 Mac 环境；本项目不宣称完成真实用户实验。
