# AI Infra 知识库 · xiaoxuanfeng

以 **AI Infra 知识库** 为核心的端到端学习网站，内置 [AIInfraGuide](https://github.com/caomaolufei/AIInfraGuide) 知识库（**108 篇教程 + 181 篇面试题 + 更新日志**），并整合了 **LLM 推理框架专题**、**DeepInfer 源码教学**、**自动驾驶 / 具身智能训练框架** 三大自有模块。

- **AI Infra 知识库** — 学习路线 / 前置知识 / CUDA 算子优化 / 分布式训练 / 推理优化 五大分类共 108 篇教程，加上按「公司 tier → 公司 → 面试题」分组的 181 篇面试宝典。
- **LLM 推理** — vLLM、vLLM-Ascend、nano-vLLM-NPU、SGLang 四大推理框架，与 KV Cache、KV Pool、P/D 分离、服务调度、Mooncake 等专题的 **Pi-0.5 粒度**源码级分析（每个关键点附真实源码 + 逐行解释 + 可点击跳转 GitHub 的文件路径）。
- **DeepInfer** — DeepInfer 剖面（8 页静态教学站，固定 commit `5537415`）+ mini-DeepInfer 教学引擎（14 课从一条请求读懂 DeepInfer 源码）。
- **自动驾驶 / 具身智能** — Voyager、DriveVLA-W0、Emu3、Pi-0.5、π0、MTR、UniAD、Cosmos-Framework 等训练框架的代码级逐步分析。

## 功能特性

- **顶部导航**（知识库 / 前置知识 / CUDA / 推理优化 / 分布式 / 面试宝典 / LLM推理 / DeepInfer / 自动驾驶）作为主导航，随所在区段自动高亮。
- **侧边栏联动**：左侧侧边栏跟随顶部菜单，显示当前区段子目录（AIInfra 分类章节树 / 三大模块各自目录）；直接输入 URL 或站内跳转也会自动切到对应子目录并展开当前章节。
- **全站搜索**：顶部搜索框实时检索教程与面试题，下拉结果一键跳转。
- **明暗主题**：🌙/☀️ 一键切换，记忆选择并跟随系统偏好（`index.html` 首帧防闪烁脚本避免刷新闪白）。
- **渲染能力**：KaTeX 公式、Mermaid 图（可缩放拖拽）、代码块一键复制、图片懒加载、「参考资料」小节聚合。
- **页面导出**：任意内容页一键导出 PDF / HTML / Markdown。
- **性能**：内容页全部路由级代码分割，首屏只加载通用壳。

## 快速开始

```bash
npm install
npm run dev
```

## 内容总览

### AI Infra 知识库

嵌入 [AIInfraGuide](https://github.com/caomaolufei/AIInfraGuide) 知识库内容，`import.meta.glob` 全量加载 markdown 并建索引：

| 分类 | 数量 | 说明 |
|------|------|------|
| AIInfra 学习路线 | 1 | 系统化学习路径与知识图谱 |
| 前置知识 | 20 | GPU 硬件、编程语言、数学、Transformer、PyTorch、集合通信 |
| CUDA 编程与算子优化 | 24 | CUDA 编程模型、Reduce/GEMM/Softmax/Attention 算子、AI 编译器、性能工具链 |
| 分布式训练 | 17 | 数据并行、ZeRO、张量/流水线并行、3D 并行、MoE |
| 推理优化 | 46 | 推理引擎核心技术、nano-vllm 源码、量化、投机解码、PD 解耦、端侧推理 |
| 面试宝典 | 181 | 覆盖 65 家公司，按 T0–T5 + 综合 tier 分级（面试题 / 实习 / 校招 / 社招） |
| 更新日志 | 1 | AIInfraGuide 内容更新记录 |

### 推理框架专题

自研源码级专题（`Pi-0.5 粒度`：附真实源码 + 逐行解释 + GitHub 跳转链接），涵盖四大推理框架与 KV Cache、KV Pool、P/D 分离、服务调度、调度器网关、Mooncake、Attention 精读、学习资料索引等 40+ 页面。

### DeepInfer 教学

- **DeepInfer 剖面** — iframe 嵌入 `public/deepinfer-explained/` 静态教学站（8 个 HTML 页：整机剖面 / 请求与调度 / 运行时与异步 / 模型与注意力 / 采样与结构 / 测量与效率 / 生产恢复 / 整机图谱）。
- **mini-DeepInfer 教学引擎** — 面向 Ascend 910C 的精简教学推理引擎，14 课从一条请求读懂 DeepInfer 源码。
- **nano-vLLM → DeepInfer** — 34 节增量改写学习路线（从 nano-vllm 一个 PR 一个 PR 改写成 DeepInfer）。

### 训练框架分析

8 大框架代码级分析：Voyager、DriveVLA-W0、Emu3、Pi-0.5、π0、MTR、UniAD、Cosmos-Framework，每个关键点附真实源码与可点击跳转 GitHub 的文件路径。

## 项目结构

```
xiaoxuanfeng/
├── index.html                  # 入口（防闪烁主题脚本 + 站点标题）
├── package.json
├── vite.config.ts
├── public/
│   ├── inferflux/              # 3D / 交互可视化静态页（模型结构、Transformer、P/D 模拟器等）
│   ├── deepinfer-explained/    # DeepInfer 剖面静态站（8 个 HTML 教学页，无构建依赖）
│   └── images/                 # AIInfra 知识库文章配图（120+ 张，含 quantization / inference-engine 等 5 个子目录）
├── src/
│   ├── main.tsx                # 应用入口（手动关闭滚动位置恢复）
│   ├── App.tsx                 # 路由配置（60+ 条，路由级代码分割，/login 与未知路径重定向首页）
│   ├── index.css               # 全局样式（VitePress 设计令牌，支持深色主题）
│   ├── components/
│   │   ├── Layout.tsx          # 顶部导航 + 跟随顶部菜单联动的侧边栏 + 右侧目录
│   │   ├── TopNav.tsx          # 顶部导航（模块链接 + 全站搜索 + 主题切换 + GitHub）
│   │   ├── Sidebar.tsx         # 侧边栏渲染（分组/子项/搜索过滤/激活态）
│   │   ├── sidebarData.ts      # 侧边栏菜单数据（纯数据模块）+ 路径/搜索工具
│   │   ├── ThemeToggle.tsx     # 明暗主题切换（localStorage + 系统偏好）
│   │   ├── MarkdownView.tsx    # AIInfra 文章渲染（KaTeX/Mermaid/复制按钮/参考资料聚合）
│   │   ├── MermaidDiagram.tsx  # Mermaid 图表渲染（支持缩放/拖拽）
│   │   ├── CodeBlock.tsx       # 代码块 / Callout / 外部链接 / 资源表格
│   │   ├── TableOfContents.tsx # 右侧目录自动生成
│   │   ├── ExportButton.tsx    # 页面导出（PDF/HTML/Markdown）
│   │   ├── PageHeader.tsx      # 页面头部（标题 / 日期 / 阅读时长 / 标签）
│   │   ├── AIInfraCategoryCard.tsx # 知识库分类卡片
│   │   ├── BackToTop.tsx       # 回到顶部
│   │   └── LoadingSpinner.tsx  # 加载指示器
│   ├── aiinfra/                # AIInfra 知识库内容层与渲染管线
│   │   ├── content/            # 复制的 markdown（guides/interview/posts，108+181+1）
│   │   ├── markdown.ts         # marked 自定义 renderer + KaTeX + DOMPurify，图片/站内链接改写
│   │   ├── content.ts          # import.meta.glob 加载、frontmatter 解析与索引
│   │   ├── metadata.ts         # 分类/模块/面试 tier 元数据与 URL 映射
│   │   ├── sidebar.ts          # 动态生成 AIInfra 侧边栏（分类→章节→文章 + 面试分组）
│   │   ├── grouping.ts         # 章节分组
│   │   ├── frontmatter.ts      # YAML frontmatter 解析
│   │   └── types.ts
│   ├── data/vllmQuickStart.ts  # vLLM 快速入门页文章数据（知乎专栏抓取）
│   ├── utils/export.ts         # 页面导出工具（PDF / HTML / Markdown）
│   └── pages/                  # 全部内容页（见「页面路由」）
│       ├── HomePage.tsx        # 首页 — AIInfraGuide 风格 Hero + 统计 + 分类卡片 + 框架专题 + 学习路径
│       ├── OverviewPage.tsx    # LLM 推理总体架构
│       ├── VLLMPage.tsx / VLLMArchPage.tsx / VLLMQuickStartPage.tsx / VLLMAscendPage.tsx / NanoVLLMPage.tsx / SGLangPage.tsx / ComparisonPage.tsx
│       ├── KVCachePage.tsx / SGLangKVCachePage.tsx / VLLMKVCachePage.tsx / KVCacheComparePage.tsx
│       ├── KVPoolPage.tsx / MooncakeKVPoolPage.tsx / MemCachePage.tsx / MooncakePage.tsx
│       ├── PDSeparationPage.tsx
│       ├── ServingSchedulerPage.tsx / VllmSchedulerPage.tsx / SGLangSchedulerPage.tsx
│       ├── RouterPage.tsx / SGLangGatewayPage.tsx / VllmRouterPage.tsx
│       ├── AttentionCloseReadingPage.tsx / AttentionENPage.tsx / InfraTechPage.tsx
│       ├── LLMLearningPage.tsx / Nanovllm2DeepinferPage.tsx
│       ├── DeepInferExplainedPage.tsx / DeepInferMiniPage.tsx / DeepInferLesson1..14Page.tsx
│       ├── AutoDriveHomePage.tsx / AutoDriveOverviewPage.tsx / VoyagerPage.tsx / DriveVLAW0Page.tsx / Emu3Page.tsx / Pi05Page.tsx / Pi0Page.tsx / MTRPage.tsx / UniADPage.tsx / CosmosFrameworkPage.tsx
│       ├── InferFlux3DPage.tsx / VisualizerPage.tsx     # 3D / 交互可视化容器页
│       └── aiinfra/
│           ├── AIInfraHomePage.tsx      # 知识库首页 — Hero + 统计 + 分类卡片 + 面试宝典入口
│           ├── ModuleLandingPage.tsx    # 模块落地页（前置知识/CUDA/分布式/推理优化）
│           ├── AIInfraGuidePage.tsx     # 指南详情（面包屑 + MarkdownView + 上下篇）
│           ├── InterviewIndexPage.tsx   # 面试宝典索引（tier→公司分组）
│           ├── InterviewDetailPage.tsx  # 面试题详情
│           ├── UpdateLogPage.tsx        # 更新日志
│           └── NotFoundHint.tsx         # 404 提示
└── scripts/                    # 开发期 smoke / e2e / 截图脚本（Playwright）
```

## 核心架构

### 路由与代码分割

`App.tsx` 内所有内容页通过 `React.lazy` 做路由级代码分割，首屏只加载 `Layout` 与通用可视化壳。所有内容页直接公开访问（登录墙已移除）：`/login` 与未知路径统一重定向首页。

### AIInfra 内容渲染管线

```
src/aiinfra/content/**/*.md
  → import.meta.glob(?, { eager: true }) 全量加载
  → frontmatter.ts 解析 YAML → content.ts 建索引（guides/interviews/posts）
  → markdown.ts：marked 自定义 renderer
      · KaTeX（$$…$$ 块级 + $…$ 行内，代码块内不误伤）
      · Mermaid 代码块 → 交给 MermaidDiagram 渲染（可缩放拖拽）
      · 图片 src 改写：/AIInfraGuide/images/… 与 …/public/images/… → /images/…
      · 站内链接改写：/AIInfraGuide/<prefix>/<id> → /aiinfra/<prefix>/<id>
      · 外链自动新窗口 + rel=noopener
      · 最终 DOMPurify 净化
```

### 导航与侧边栏联动

顶部导航（`TopNav.tsx`）9 个入口，按「tab 归属 / 路径前缀」判定高亮；`Layout` 根据当前路径调用 `getSidebarForPath()`（`aiinfra/sidebar.ts`）决定显示哪套子目录侧边栏：

- `/deepinfer*` → DeepInfer 目录（剖面 8 页 + mini 十四课）
- `/auto-drive*` → 自动驾驶目录（8 大训练框架）
- `/aiinfra/interview*` → 面试宝典目录（tier → 公司 → 面试题）
- `/aiinfra/prerequisites|cuda|distributed|inference` → 对应分类章节树
- `/aiinfra*` → 完整知识树（学习路线 + 4 分类 + 面试 + 更新日志）
- 其余 → LLM 推理目录

### 主题

`localStorage['color-theme']` + `prefers-color-scheme` 决定明暗；`index.html` 内联脚本在首帧前写入 `.dark` class 防闪烁；VitePress 设计令牌（CSS 变量）驱动全站配色。

## 侧边栏结构

### LLM 推理

```
┌─ LLM 推理（区段侧栏）─────────────────┐
首页 / 总体架构
vLLM
├── vLLM / vLLM Arch / vLLM 快速入门
vLLM-Ascend / nano-vLLM-NPU / SGLang / 框架对比
KV Cache
├── 概览 / SGLang KV Cache 机制 / vLLM KV Cache 机制 / SGLang vs vLLM 对比
KV Pool
├── 概览 / Mooncake KVPool / Ascend MemCache
P/D 分离
服务调度
├── 概览 / vLLM 调度 / SGLang 调度
调度器
├── AIBrix / SGLang Model Gateway / vLLM Router
Mooncake / Attention (精读) / Attention (论文-EN) / InfraTech / 推理框架学习资料 / nano-vLLM → DeepInfer
模型可视化
├── LLM 业务处理视图 / GPT 架构 3D 透视 (external) / MiMo-V2.5 模型结构 3D
├── Qwen3.8 vs DeepSeek V4 架构 3D / Transformer Explainer (GPT-2)
└── Transformer + Speculative 3D (external) / PD 分离模拟器 (external) / vLLM P/D 分离模拟器 (external)
└────────────────────────────────────────┘
```

### DeepInfer

```
┌─ DeepInfer（区段侧栏）─────────────────┐
DeepInfer 剖面
├── 总览（整机剖面）/ 请求与调度 / 运行时与异步 / 模型与注意力
└── 采样与结构 / 测量与效率 / 生产恢复 / 整机图谱
mini-DeepInfer 教学引擎
└── 十四课学习路径（①跟踪一个请求 … ⑭发出去了不等于已提交）
└────────────────────────────────────────┘
```

### 自动驾驶

```
┌─ 自动驾驶（区段侧栏）─────────────────┐
首页 / 总体架构
训练框架
├── Voyager / DriveVLA-W0 / Emu3 / Pi-0.5 / π0 / MTR / UniAD / Cosmos-Framework
└────────────────────────────────────────┘
```

### AIInfra 知识库

顶部「知识库」显示完整知识树（分类头为彩色圆点，按「分类 → 章节 → 文章」动态生成）；点顶部「前置知识 / CUDA / 推理优化 / 分布式」时聚焦对应分类章节树；「面试宝典」显示 tier → 公司 → 面试题三级结构：

```
AI Infra 知识库（/aiinfra）
├── 知识库首页            (/aiinfra)
├── AI Infra 学习路线
├── 前置知识 (20)
├── CUDA 算子优化 (24)
├── 分布式训练 (17)
├── 推理优化 (46)
├── 面试宝典             (/aiinfra/interview，T0–T5 + 综合 → 公司 → 面试题)
└── 更新日志             (/aiinfra/blog/update-log)
```

## 页面路由

### LLM 推理

| 路由 | 页面 |
|------|------|
| `/` | 首页 |
| `/overview` | 总体架构 |
| `/vllm` | vLLM |
| `/vllm-arch` | vLLM Arch |
| `/vllm-quickstart` | vLLM 快速入门 |
| `/vllm-ascend` | vLLM-Ascend |
| `/nano-vllm` | nano-vLLM-NPU |
| `/sglang` | SGLang |
| `/comparison` | 框架对比 |
| `/kv-cache` | KV Cache 概览 |
| `/sglang-kv-cache` | SGLang KV Cache 机制 |
| `/vllm-kv-cache` | vLLM KV Cache 机制 |
| `/kv-cache-compare` | SGLang vs vLLM 对比 |
| `/kv-pool` | KV Pool 概览 |
| `/mooncake-kvpool` | Mooncake KVPool |
| `/memcache` | Ascend MemCache |
| `/pd-separation` | P/D 分离 |
| `/serving-scheduler` | 服务调度 |
| `/vllm-scheduler` | vLLM 调度模块 |
| `/sglang-scheduler` | SGLang 调度模块 |
| `/router` | AIBrix |
| `/sglang-gateway` | SGLang Model Gateway |
| `/vllm-router` | vLLM Router |
| `/mooncake` | Mooncake 概览 |
| `/attention-close-reading` | Attention (精读) |
| `/attention-en` | Attention (论文-EN) |
| `/infratech` | InfraTech |
| `/llm-learning` | 推理框架学习资料 |
| `/nanovllm2deepinfer` | nano-vLLM → DeepInfer |

### DeepInfer

| 路由 | 页面 |
|------|------|
| `/deepinfer/index` | 总览（整机剖面） |
| `/deepinfer/scheduling` | 请求与调度 |
| `/deepinfer/runtime` | 运行时与异步 |
| `/deepinfer/model` | 模型与注意力 |
| `/deepinfer/sampling` | 采样与结构 |
| `/deepinfer/performance` | 测量与效率 |
| `/deepinfer/production` | 生产恢复 |
| `/deepinfer/atlas` | 整机图谱 |
| `/deepinfer/mini` | mini-DeepInfer 教学引擎（整合页） |
| `/deepinfer/lesson/1` … `/deepinfer/lesson/14` | mini-DeepInfer 十四课 |

### 自动驾驶

| 路由 | 页面 |
|------|------|
| `/auto-drive` | 自动驾驶首页 |
| `/auto-drive/overview` | 总体架构 |
| `/auto-drive/voyager` | Voyager |
| `/auto-drive/drivevla-w0` | DriveVLA-W0 |
| `/auto-drive/emu3` | Emu3 |
| `/auto-drive/pi-0-5` | Pi-0.5 |
| `/auto-drive/pi0` | π0 |
| `/auto-drive/mtr` | MTR |
| `/auto-drive/uniad` | UniAD |
| `/auto-drive/cosmos-framework` | Cosmos-Framework |

### AIInfra 知识库

| 路由 | 页面 |
|------|------|
| `/aiinfra` | 知识库首页 |
| `/aiinfra/guides/*` | 学习路线文章 |
| `/aiinfra/prerequisites/*` | 前置知识文章 |
| `/aiinfra/cuda/*` | CUDA 算子优化文章 |
| `/aiinfra/distributed/*` | 分布式训练文章 |
| `/aiinfra/inference/*` | 推理优化文章 |
| `/aiinfra/interview` | 面试宝典索引（tier → 公司分组） |
| `/aiinfra/interview/:id` | 面试题详情 |
| `/aiinfra/blog/update-log` | 更新日志 |
| `/aiinfra/:prefix` | 模块落地页 |

### 可视化 & 其他

| 路由 | 页面 |
|------|------|
| `/model-structure-3d` | MiMo-V2.5 模型结构 3D |
| `/arch-compare-3d` | Qwen3.8 vs DeepSeek V4 架构 3D |
| `/transformer-explainer` | Transformer Explainer (GPT-2) |
| `/business-process` | LLM 业务处理视图 |
| `/login` | 重定向首页（登录墙已移除，旧书签兼容） |

## 内容覆盖明细

### 推理框架分析

| 页面 | 说明 |
|------|------|
| **首页** | AIInfraGuide 风格 Hero + 全站统计（108 教程 / 181 面试题 / 6 大模块）+ AI Infra 知识库分类卡片 + 推理框架专题卡片 + 结构化学习路径 + 最近更新 |
| **总体架构** | 通用推理架构图、框架总览对比表、请求生命周期、核心模块对比 |
| **vLLM** | PagedAttention 原理、多进程架构、5 大核心模块（Engine/Scheduler/BlockManager/Worker/ModelRunner）、类图 |
| **vLLM Arch** | V1 架构详解、Engine Core 设计 |
| **vLLM 快速入门** | 安装、配置、启动、API 调用 |
| **vLLM-Ascend** | 硬件可插拔插件架构、CANN 软件栈、与 CUDA vLLM 的关键差异 |
| **nano-vLLM-NPU** | 精简架构（~2,428 行）、Qwen3-0.6B 模型结构、三种 Attention 实现、NPU 优化技术 |
| **SGLang** | RadixAttention 前缀树、零开销 CPU 调度器、Prefill-Decode 分离架构 |
| **框架对比** | 10 维度综合对比表、KV Cache 管理对比、调度策略对比、硬件抽象对比、适用场景推荐 |
| **推理框架学习资料** | 分门别类整理 GitHub 权威仓库与必读论文（官方框架 / 源码笔记 / KV Cache 调度 / Kernel 加速库 / 量化压缩 / DeepSeek 推理生态 / 前沿论文），链接经 GitHub API 核实 |
| **nano-vLLM → DeepInfer** | 从 nano-vllm（1.4k 行 Python）一个 PR 一个 PR 改写成 DeepInfer 的学习路线：34 节增量 PR（复现瓶颈 → 追问本质 → 对照 DeepInfer 实现 → 同一实验验收），覆盖引擎控制面、解码加速、KV 与显存、DeepSeek-V4.1-Flash 各组件、分布式并行 |

### 推理框架专题

| 页面 | 说明 |
|------|------|
| **KV Cache 概览** | KV Cache 数学原理、4 种管理方案（重计算/共享前缀/压缩/溢出）、PagedAttention、RadixAttention、GQA/MQA、量化 |
| **SGLang KV Cache 机制** | RadixAttention 树、缓存命中策略、Memory Pool 管理 |
| **vLLM KV Cache 机制** | PagedAttention 分页、BlockManager、前缀缓存 (APC) |
| **SGLang vs vLLM 对比** | 两大框架 KV Cache 管理机制逐项对比 |
| **KV Pool 概览** | 内存共享机制（GlobalPageTable + 引用计数）、分层存储 HBM→DRAM→SSD、P/D 分离交互、业界方案对比 |
| **Mooncake KVPool** | HIXL Engine 详解、UB 协议、LLM-DataDist V2、多链路拓扑、FabricMem、vllm-ascend 部署 |
| **Ascend MemCache** | MetaService + LocalService 架构、MemFabric OneCopy、7 种硬件路径、KV Block API、vllm-ascend 集成 |
| **P/D 分离** | Prefill/Decode 解耦原理、KV Cache 传输（NCCL/RDMA/Mooncake）、调度策略、vLLM/SGLang/Mooncake 实现对比 |
| **服务调度** | vLLM 与 SGLang 调度模块对照分析（概览层）：六大共同点（迭代级 Continuous Batching / Token Budget + Chunked Prefill / 前缀缓存深度集成 / 抢占 + 缓存恢复 / 优先级调度 / 调度与执行重叠）+ 七大差异点（进程模型 / Block Hash vs Radix Tree / 2 种 vs 6 种策略 / 抢占机制 / 固定 vs 动态 Token 预算 / prefill-decode 共存 / 可观测与路由联动）+ 综合对比表 + 选型建议，26 处 SrcLink（vLLM + SGLang 双源） |
| **vLLM 调度** | vLLM V1 Scheduler：单轮 schedule() 三步主循环、双等待队列、Token Budget 切片式 Chunked Prefill、regenerate 式抢占、前缀缓存三层架构（KVCacheManager→Coordinator→BlockPool）、FCFS/PRIORITY 策略、AsyncScheduler placeholder 流水线化调度，Pi-0.5 粒度 + 26 处 SrcLink |
| **SGLang 调度** | SGLang Scheduler：单线程 polling 事件循环 + GPU/CPU overlap、get_next_batch_to_run 决策、PrefillAdder token 预算管家、Radix Cache 前缀树（lock_ref 保护 / LRU-LFU 驱逐）、cache-aware 策略（LPM/DFS-Weight/ROUTING_KEY）、retract_decode 抢占、mixed chunk 混合前向、scheduler_components 20+ 子组件，Pi-0.5 粒度 + 28 处 SrcLink |
| **AIBrix** | K8s 控制平面 + Envoy 数据面、多策略加权路由、PodAutoscaler、ModelRouter、KV Cache 管理、P/D 分离路由、StormService |
| **SGLang Model Gateway** | 纯 Rust 调度网关（63K 行）、控制面+数据面、7 种负载均衡策略、Radix 前缀树、PD 路由器、gRPC 管线、OpenAI 路由 + MCP、可靠性/可观测性，与 AIBrix 合并对比 |
| **vLLM Router** | vLLM 版调度网关（36K 行 Rust，SGLang Model Gateway 官方 fork）：fork 差异总览、双入口（Rust bin + PyO3）、6 种负载均衡策略（含新增 rendezvous_hash）、vLLM 两阶段 P/D 路由（NIXL/Mooncake/MoRI-IO 三种 KV Connector + logprobs 合并 + 响应存储）、ZMQ + K8s 双通道服务发现、OpenAI 后端代理、IGW 多路由器、OTel 可观测性、多后端 tokenizer，与母体/AIBrix 三方对比 |
| **Mooncake 概览** | KVCache-Centric 分离式推理，概览（六句话速懂 + 双路径部署池化 vs 非池化 + 关键指标）+ 三面分离（元数据面/存储面/传输面）：缓存池化（Segment 挂载 + CacheLib/Offset 双分配器 + RANDOM/FREE_RATIO_FIRST/CXL 分配策略 + Ranked 采样 kCandidateMultiplier=6 + 两阶段 Put/Get + 读租约）、缓存管理（0.90 水位触发 EvictionThreadFunc + BatchEvict 并行普查按租约截止排序 + 软钉 30min/硬钉保护 + 组驱逐 + offload/promotion 换出换入）、P/D 分离数据同步（vllm_v1_proxy 两阶段代理 kv_transfer_params 邮包 + MooncakeConnector TE 直传 + MooncakeStoreConnector XpYd 池化 + PG credit-ack 数据面）、**非池化场景专题（§4.6：控制面 pull + 数据面 push，KV Cache 存取全流程——业务流程图 + 全流程时序图 + register_kv_caches/batch_register_memory 注册 → ZMQ MooncakeAgentMetadata 通知 → send_kv_to_decode/_build_transfer_params 地址换算 → batch_transfer_sync_write RDMA 直写 → TRANS_DONE 回执 → request_finished 延迟释放，含部分前缀命中/TP 分片/超时兜底/异常处理）**，Pi-0.5 粒度 + 44 处 SrcLink |

### DeepInfer 专题

| 页面 | 说明 |
|------|------|
| **DeepInfer 剖面（8 页）** | iframe 嵌入 `public/deepinfer-explained/` 静态教学站（固定 DeepInfer commit `5537415`，中文源码导读，无 GPU 实测）：整机剖面 / 请求与调度 / 运行时与异步 / 模型与注意力 / 采样与结构 / 测量与效率 / 生产恢复 / 整机图谱，说明 DeepInfer（DeepSeek 生产推理引擎开源版）每个模块负责什么、数据怎样传递、执行顺序为什么成立 |
| **mini-DeepInfer 教学引擎** | 面向 Ascend 910C 的精简教学推理引擎（Python + PyTorch）：一条请求从调度、模型执行、采样到结果提交的完整路径；不用真实权重也能跑（整数 Runner / 随机小模型），910C 上用 Qwen3.5-0.8B/2B 真实权重做投机解码验证。整合页含最小执行循环、核心对象、三种执行方式、DeepInfer 源码映射与实机验证记录 |
| **十四课学习路径** | 从单请求到批次调度、从函数返回到设备完成、再到跨轮分块，每课一个要回答的问题与可运行入口：①跟踪一个请求 ②真实权重与 KV Cache ③同步批处理 ④Qwen3.5 的两种缓存 ⑤缓存为什么还不能还 ⑥NPU 算完 CPU 就能读吗 ⑦结果回来后再提交进度 ⑧BatchEngine 分步执行 ⑨等待期间准备新文本 ⑩先准备采样索引 ⑪下一轮先发出去 ⑫请求结束下一轮已发出 ⑬新请求放进哪一轮 ⑭发出去了不等于已提交 |

### 训练框架分析（Pi-0.5 粒度 · 代码级）

| 页面 | 说明 |
|------|------|
| **自动驾驶首页** | 8 大训练框架卡片（Voyager / DriveVLA-W0 / Emu3 / Pi-0.5 / π0 / MTR / UniAD / Cosmos-Framework）+ 学习路径 |
| **总体架构** | 端到端自动驾驶核心范式：模仿学习、强化学习、VLA 架构 |
| **Voyager** | NVIDIA 端到端自动驾驶训练框架，世界模型 + 规划器 |
| **DriveVLA-W0** | 华为 VLA 端到端大模型：train_moe.py / train_pi0.py 入口、Flow-Matching 目标、ZeRO-3、关键配置速查 |
| **Emu3** | 智源多模态大一统模型：训练入口、VQ tokenizer、next-token 预测、tiktoken |
| **Pi-0.5** | PI 通用机器人基础模型，18 处文件引用可点击跳转 GitHub（lerobot / openpi / NPU 新增文件自动路由） |
| **π0** | PI 旗舰机器人基础模型，跨具身泛化 |
| **MTR** | Waymo 多模态轨迹预测：train.py → train_utils.py → MotionTransformer → mtr_encoder（mask-cat 30 维 / knn_batch_mlogk K=16）→ mtr_decoder（6 层深度监督 / intention points）→ nll_loss_gmm_direct（log_std clip）→ waymo 29 维特征 → collate_batch |
| **UniAD** | 端到端自动驾驶六任务统一（CVPR 2023 最佳论文）：uniad_dist_train.sh → mmdet Runner → uniad_e2e → uniad_track（901 query / QIM / MemoryBank）→ motion_head（query 级联 / cumsum）→ planning_head（detach）→ 两阶段课程训练对比，13 个 GitHub SrcLink |
| **Cosmos-Framework** | NVIDIA 世界模型训练/微调基础设施：`--sft-toml` 唯一入口 + `--deterministic` 双阶段 → 三层配置流（TOML→pydantic extra="forbid"→Hydra override→LazyConfig）→ PATH_REMAPS 最长前缀重映射 → ImaginaireTrainer（megatron parallel_state）→ train() 循环（grad_accum 闸门）→ training_step（ddp_sync_grad + GradScaler）→ ContextParallelDataWindow（CP 数据窗口 / all_reduce stop 信号）→ DistillationTrainer（closures + PhaseOptimizer）→ GradClip 按 mesh 分组 → LoRA-only SFT 配方，14 个 GitHub SrcLink |

### 模型可视化

| 页面 | 说明 |
|------|------|
| **LLM 业务处理视图** | 3 个 3D 交互场景：推理请求全流程、Transformer 内部处理、P/D 分离业务处理（数据流 / KV 块 / token 现场动态模拟） |
| **MiMo-V2.5 模型结构 3D** | 310B omni-modal MoE 模型结构的 3D 交互可视化，可切 Tensor/Data/Expert 并行与 P/D 部署 |
| **Qwen3.8 vs DeepSeek V4 架构 3D** | 并排对比两大 2026 新架构的 3D 可视化：内置 8 个模型可任意两两对比（Qwen3.8 / DeepSeek V4 / Kimi K3 / GLM-5 / Gemma 4 / MiniMax M2.5 / Step 3.5 / 2017 原始 Transformer），Story mode 分章节导览、token 流动动画、组件点击聚焦与暗/亮主题切换，模块附真实来源参数标注 |
| **Transformer Explainer (GPT-2)** | 参照 poloclub/transformer-explainer 构建的 GPT-2 内部机制交互式可视化（5 组真实 distilgpt2 激活数据，Attention 三阶段矩阵展开，温度/top-k/top-p 实时重采样） |

### 其他

| 页面 | 说明 |
|------|------|
| **Attention (精读)** | Transformer Attention 机制深入解析 |
| **Attention (论文-EN)** | "Attention Is All You Need" 论文精读 |
| **InfraTech** | 推理基础设施技术栈 |

## 各框架核心模块覆盖

### 推理框架

| 模块 | vLLM | vLLM-Ascend | nano-vLLM | SGLang |
|------|------|-------------|-----------|--------|
| 调度器 (Scheduler) | ✅ | ✅ (继承) | ✅ (FCFS/SJF/优先级) | ✅ (零开销) |
| 调度模块源码分析 | ✅ 服务调度/vllm-scheduler（V1 三步主循环 + AsyncScheduler） | — | — | ✅ 服务调度/sglang-scheduler（Radix 调度器 + PrefillAdder） |
| KV Cache 管理 | ✅ PagedAttention | ✅ (继承) | ✅ PagedAttention | ✅ RadixAttention |
| 内存管理 (BlockManager) | ✅ | ✅ | ✅ | — |
| 模型执行 (ModelRunner) | ✅ | ✅ | ✅ | — |
| 硬件抽象 | ✅ (内置) | ✅ (插件) | ✅ (直接集成) | ✅ (统一抽象) |
| 并行策略 | ✅ TP/PP/DP/EP/CP | ✅ TP/EP | ✅ TP | ✅ TP/PP/DP/EP/SP |
| 前缀缓存 | ✅ APC | ✅ (继承) | ✅ | ✅ Radix Tree |
| 图编译 | ✅ CUDA Graph | ✅ | ✅ torchair | ✅ |

### DeepInfer 专题

| 维度 | DeepInfer 剖面 | mini-DeepInfer 十四课 | nano-vLLM → DeepInfer |
|------|---------------|----------------------|------------------------|
| 形式 | 8 页静态剖面教学站（iframe 嵌入） | 14 个源码级课程页 + 整合页 | 34 节增量改写路线整合页 |
| 内容 | 整机剖面 → 单机制拆解（请求/调度/运行时/模型/采样/性能/生产/图谱） | 一条请求从提交到回收的每一步（可运行） | 从 nano-vllm 增量改写成 DeepInfer（复现 → 实现 → 验收） |
| 数据来源 | DeepInfer commit `5537415`（中文导读，无 GPU 实测） | AkiYangDev/mini-deepinfer（Ascend 910C + Qwen3.5 实机验证） | justkyriecai/nanovllm2deepinfer（个人学习项目） |
| 互补关系 | 讲"现成引擎内部长什么样" | 讲"一条可运行的 Python 代码路径" | 讲"怎么一步步做出来" |

### 训练框架

| 维度 | MTR | DriveVLA-W0 | Emu3 | Pi-0.5 | UniAD | Cosmos-Framework |
|------|-----|-------------|------|--------|-------|------------------|
| 任务 | 轨迹预测 | VLA 端到端驾驶 | 多模态生成 | VLA 机器人 | 端到端驾驶 | 世界模型训练基础设施 |
| 代码级分析 | ✅ 10 节 | ✅ 训练入口/Flow-Matching/ZeRO-3 | ✅ 入口/VQ/next-token | ✅ 18 处 GitHub 链接 | ✅ 11 节 | ✅ 12 节 |
| GitHub 源码链接 | ✅ 8+ | ✅ 13+ | ✅ 12+ | ✅ 18 | ✅ 13+ | ✅ 14+ |

## 包含的图表类型

### 架构图 (Flowchart)

- 通用 LLM 推理分层架构图
- vLLM V1 多进程架构图（API Server / Engine Core / GPU Worker / DP Coordinator）
- vLLM-Ascend 硬件可插拔架构图
- nano-vLLM-NPU 精简架构图
- SGLang 整体架构图
- Mooncake KVCache-Centric 架构图
- **Mooncake 非池化 P/D 分离 KV Cache 存取业务流程图（§4.6，端到端业务视角）**
- Mooncake 两种传输引擎架构图
- HIXL + Mooncake 分层架构图
- LLM-DataDist V2 架构图
- Ascend MemCache 架构图
- KV Pool 分层存储架构图
- MemFabric OneCopy 数据流图
- FabricMem 超节点全局内存池图
- **mini-DeepInfer 最小执行循环图（接收请求 → 调度 → 预留缓存 → 元数据 → 模型计算 → 采样 → 提交进度 → 停止判断 → 回收资源）**
- **nano-vLLM → DeepInfer 学习路径依赖图（34 节按章节依赖组织的 flowchart）**
- **MTR 训练流程 / 编码器-解码器架构图**
- **UniAD 六任务端到端架构图**
- **Cosmos-Framework 仓库整体布局 / 三层配置系统图**
- **vLLM V1 调度一次 step 生命周期图**
- **SGLang 调度一次 iter 决策图 / PrefillAdder 预算决策图 / Radix Cache 驱逐流程图**
- **vLLM RequestStatus 状态转移图**
- **AsyncScheduler schedule/execute 重叠时序图**
- **服务调度概览双引擎架构对照图（vLLM EngineCore 单进程 vs SGLang 独立调度进程）**

### 时序图 (Sequence Diagram)

- 通用请求处理生命周期
- vLLM 请求处理时序图
- vLLM-Ascend 请求处理时序图
- SGLang RadixAttention 请求处理时序图
- Mooncake P/D 分离全流程时序图（4 阶段）
- **Mooncake 非池化 P/D 分离 KV Cache 存取全流程时序图（§4.6，组件 + 代码标注）**
- Mooncake 多轮对话 P/D 优化时序图
- HIXL 单边通信 vs 传统双边通信对比图
- Transfer Engine GPU Direct RDMA 数据流图
- HIXL Engine 单边零拷贝数据流图
- P/D 分离 KV Cache 传输时序图
- **Cosmos-Framework 端到端训练流程时序图（TOML → 配置 → Trainer → 数据窗口 → 分布式训练）**

### 类图 (Class Diagram)

- vLLM 核心类关系图（LLMEngine → Scheduler / BlockManager → Worker → ModelRunner）

### 甘特图 (Gantt)

- Mooncake Layer-wise Pipeline 甘特图

### 数据流图

- PagedAttention 逻辑序列到物理块映射图
- RadixAttention Radix Tree 前缀共享示例图
- Prefill-Decode 分离架构图

### 其他（静态站内嵌可视化）

- DeepInfer 剖面 8 页内嵌的交互图：静态结构图、参数对照轻量交互、时间依赖机制连续播放/暂停/回看（运动时间与小尺寸数据为教学示意，非硬件 trace）

## 技术栈

- **前端框架**: React 19 + TypeScript
- **构建工具**: Vite 8
- **样式方案**: Tailwind CSS 4 + VitePress 设计令牌（CSS 变量，`.dark` 深色模式）
- **路由**: React Router 7（内容页 `React.lazy` 路由级代码分割）
- **Markdown 渲染**: marked 16 + KaTeX + DOMPurify（AIInfra 文章管线，自定义 renderer）
- **图表渲染**: Mermaid.js（支持缩放/拖拽）
- **页面导出**: html2canvas-pro + jsPDF（PDF）+ turndown（HTML/Markdown）
- **主题**: `localStorage` + `prefers-color-scheme` + 首帧防闪烁脚本
- **内容来源**: 嵌入式 AIInfraGuide markdown + 自研 TSX 页面 + iframe 嵌入 `public/` 静态站（DeepInfer 剖面 / 3D 可视化）

## 构建部署

```bash
# 生产构建
npm run build

# 预览构建产物
npm run preview
```

构建产物输出到 `dist/` 目录，可直接部署到任意静态文件服务器（Nginx / CDN 等）。`public/` 下静态资源（`inferflux/`、`deepinfer-explained/`、`images/`）会一并拷入构建产物。

## 测试与脚本

`scripts/` 下为开发期 Playwright smoke / e2e / 截图脚本（非构建依赖）：

- `aiinfra-e2e.cjs` / `e2e-extra.cjs` — AIInfra 知识库端到端冒烟
- `smoke-*.cjs` — 各专题页（Mooncake / 服务调度 / SGLang Gateway / vLLM Router / 训练框架 / 3D 页面等）冒烟
- `render-*.mjs` / `shot-*.cjs` / `probe-*.cjs` — 无头截图与调试

## 外部资源

### 推理框架

| 资源 | 链接 |
|------|------|
| vLLM GitHub | https://github.com/vllm-project/vllm |
| vLLM 官方文档 | https://docs.vllm.ai |
| vLLM-Ascend GitHub | https://github.com/vllm-project/vllm-ascend |
| nano-vLLM-NPU | https://github.com/xtms/nano-vllm-npu |
| SGLang GitHub | https://github.com/sgl-project/sglang |
| SGLang 官方文档 | https://docs.sglang.io |

### DeepInfer & mini-DeepInfer

| 资源 | 链接 |
|------|------|
| DeepInfer GitHub | https://github.com/deepseek-ai/DeepInfer |
| DeepInfer 剖面在线阅读 | https://asher-xunzhang.github.io/deepinfer-explained/ |
| mini-DeepInfer | https://github.com/AkiYangDev/mini-deepinfer |
| nanovllm2deepinfer | https://github.com/justkyriecai/nanovllm2deepinfer |
| nano-vLLM | https://github.com/GeeeekExplorer/nano-vllm |

### Mooncake & KV Pool

| 资源 | 链接 |
|------|------|
| Mooncake 论文 | https://arxiv.org/abs/2407.00079 |
| Mooncake 源码 | https://github.com/kvcache-ai/Mooncake |
| HIXL (Ascend 适配) | https://gitcode.com/cann/hixl |
| Mooncake KVPool 指南 | https://gitcode.com/cann/hixl/wiki/Mooncake-KVPool%E6%8C%87%E5%8D%97 |
| Ascend MemCache | https://gitcode.com/Ascend/memcache |

### 训练框架源码

| 资源 | 链接 |
|------|------|
| Voyager (NVIDIA) | https://github.com/NVIDIA/Voyager |
| DriveVLA-W0 (华为) | https://github.com/BraveGroup/DriveVLA-W0 |
| Emu3 (智源) | https://github.com/baaivision/Emu3 |
| Pi-0.5 (lerobot) | https://github.com/huggingface/lerobot |
| Pi-0.5 (openpi) | https://github.com/physical-intelligence/openpi |
| π0 (openpi) | https://github.com/physical-intelligence/openpi |
| MTR (Waymo) | https://github.com/sshaoshuai/MTR |
| UniAD (OpenDriveLab) | https://github.com/OpenDriveLab/UniAD |
| Cosmos-Framework (NVIDIA) | https://github.com/NVIDIA/cosmos-framework |

### 论文

| 资源 | 链接 |
|------|------|
| PagedAttention (SOSP 2023) | https://arxiv.org/abs/2309.06180 |
| "Attention Is All You Need" | https://arxiv.org/abs/1706.03762 |
| Splitwise (P/D 分离) | https://arxiv.org/abs/2311.18677 |
| DistServe | https://arxiv.org/abs/2401.09670 |

### 学习资源

| 资源 | 链接 |
|------|------|
| The Illustrated Transformer | https://jalammar.github.io/illustrated-transformer/ |
| The Annotated Transformer | https://nlp.seas.harvard.edu/2018/04/03/attention.html |
| Attention? Attention! | https://lilianweng.github.io/posts/2018-06-24-attention/ |
| The Transformer Family v2.0 | https://lilianweng.github.io/posts/2023-01-27-the-transformer-family-v2/ |
| minGPT | https://github.com/karpathy/minGPT |
| nanoGPT | https://github.com/karpathy/nanoGPT |
| HuggingFace Transformers | https://github.com/huggingface/transformers |
| vLLM 技术博客 | https://blog.vllm.ai/2023/06/20/vllm.html |
| 昇腾社区 | https://www.hiascend.com |

## 第三方内容与致谢

- **AIInfraGuide**（[caomaolufei/AIInfraGuide](https://github.com/caomaolufei/AIInfraGuide)）— 知识库内容与设计风格来源，markdown 经本站渲染管线呈现，站内链接/图片自动改写。
- **DeepInfer 剖面** — 社区中文源码导读站（固定 commit `5537415`），iframe 嵌入。
- **mini-DeepInfer**（[AkiYangDev/mini-deepinfer](https://github.com/AkiYangDev/mini-deepinfer)）— Ascend 910C 实机验证的教学推理引擎。
- **nano-vLLM**（[GeeeekExplorer/nano-vllm](https://github.com/GeeeekExplorer/nano-vllm)）— nano-vLLM → DeepInfer 改写路线的起点。
- 各专题页面中标注的 SrcLink 均指向对应上游仓库真实源码，点击可跳转 GitHub。
