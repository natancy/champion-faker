# 世界杯冠军模拟器

一个纯前端静态小游戏：挑选世界杯参赛队球员，设置阵型和打法，把梦之队放入 2026 世界杯小组赛，再模拟小组赛、32 强、淘汰赛和决赛。

## 运行

直接在浏览器打开 `index.html`。

## GitHub Pages

项目已支持 GitHub Pages。推送到 `main` 分支后，仓库的 Pages 工作流会自动发布静态站点。

首次使用时，在 GitHub 仓库中进入 `Settings` → `Pages`，将 `Build and deployment` 的 `Source` 设置为 `GitHub Actions`。

访问地址通常是：

```text
https://natancy.github.io/champion-faker/
```

## 说明

- 球员池是精选模拟名单，便于离线游玩和后续替换。
- 赛事结构按 2026 世界杯 48 队、12 个小组、32 强淘汰赛的格式建模。
- 比赛结果由球员能力、阵型、打法、压迫、节奏和随机波动共同决定。
