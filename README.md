# 每日一课

每天学一个我原本不知道的知识点，涵盖常识和数理化等学科知识。

## 怎么运作

1. 我说一声「开始」。
2. 导师列出知识分类，我从中选一个（也可以选「随机惊喜」交给导师挑）。
3. 导师按**深入模式**讲这一课：讲清原理，带推导、关键数据和历史脉络，末尾给 3 条记忆锚点和几道自测题。
4. 这一课追加进笔记，并在 `log.md` 里登记一行。

## 笔记在哪

完整笔记是一个 Cursor Canvas，存在本机的工作区目录里：

```
~/.cursor/projects/c-Users-mingheh-daily-knowledge/canvases/daily-knowledge.canvas.tsx
```

仓库的 [`canvases/`](./canvases/) 里有一份副本（要在 Cursor 里打开才能渲染，GitHub 上只能看源码）。
本机那份是正本，每上完一课再复制一次：

```bash
cp ~/.cursor/projects/c-Users-mingheh-daily-knowledge/canvases/*.canvas.{tsx,data.json} canvases/
```

仓库里的 [`log.md`](./log.md) 是纯文本的学习索引，用来记录学过什么、避免重复选题，也方便定时任务读取。

## 每日提醒

企业账号未开放 Cursor Automations，所以提醒改用 Windows 计划任务实现。
工作日 10:00 弹一条系统通知，并把 Cursor 打开到这个工作区。

```powershell
# 安装 / 更新
powershell -ExecutionPolicy Bypass -File scripts\install-reminder.ps1

# 手动触发一次
Start-ScheduledTask -TaskName 'Daily Knowledge Reminder'

# 卸载
Unregister-ScheduledTask -TaskName 'Daily Knowledge Reminder' -Confirm:$false
```

`scripts/` 下的两个 `.ps1` 必须存成 **UTF-8 with BOM**——Windows PowerShell 5.1 否则会按 ANSI
读取，中文和续行反引号会一起损坏。

## 偏好

- **核心原则（2026-11-09 起，优先级最高）**：只学**会影响我决策的知识**。如果一个知识会改变我的某个决定，那么"知道它"比"精通它"更重要；反过来，不影响任何决定的知识，精通了也只是谈资。
  - 选题时先问：学完以后，我在**钱、健康、工作与职业、法律、判断信息真假、买东西**这些事上，会不会做出不一样的选择？答不上来的题目往后放。
  - 我的背景：嵌入式工程师，在诺基亚中国做 PON。**职业转型和劳动法类的题目已拆到单独的系列 [`career/`](./career/README.md)**，在另一个会话里进行；每日一课不再选这类题目。
  - 每一课末尾加一节「**这会怎样改变你的决策**」：给 2–4 个具体场景，写明"以前可能怎么做 → 知道之后怎么做"，以及这个知识**不适用**的边界。
  - 深度服务于决策：讲到足够做出正确判断为止，推导和历史只保留帮助理解"为什么该这样决定"的部分。
- **深度**：深入。愿意花 15 分钟，要推导、数据和历史脉络，不要只给结论。
- **选题**：在满足核心原则的前提下，偏好冷门但有扎实原理的题目，避免"天空为什么是蓝的"这类已经烂熟的科普。
- **语言**：中文。
- **起点**：按初学者写。课里用到的专业概念（比如音程、八度、半音）先从零解释清楚再往下推，不要默认读者有学科基础；概念之间的关系也要讲明白。
- **配图**：涉及空间、结构或物理过程的内容（比如弦的振动方式、琴键排列）要画示意图，不只用文字描述。
