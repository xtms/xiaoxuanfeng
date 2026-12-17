/** AIInfra 分类、模块与公司分级的元数据（移植自 AIInfraGuide） */
import type { CategorySlug } from './types';

export interface CategoryMeta {
  label: string;
  icon: string;
  order: number;
}

export const GUIDE_CATEGORIES: Record<CategorySlug, CategoryMeta> = {
  'learning-path': { label: 'AIInfra学习路线', icon: '🗺️', order: 1 },
  prerequisites: { label: 'AIInfra前置基础', icon: '📚', order: 2 },
  'cuda-optimization': { label: 'CUDA编程与算子优化', icon: '⚡', order: 3 },
  'distributed-training': { label: '分布式训练', icon: '🌐', order: 4 },
  'inference-optimization': { label: '推理优化', icon: '🚀', order: 5 },
  'performance-analysis': { label: '性能分析', icon: '📊', order: 6 },
};

/** 首页分类卡片的一句话描述 */
export const CATEGORY_DESCRIPTIONS: Record<CategorySlug, string> = {
  'learning-path': '系统化的 AI Infra 学习路径与知识图谱',
  prerequisites: 'GPU 架构、计算机体系结构等核心前置知识',
  'cuda-optimization': 'CUDA 编程模型、算子开发与性能优化',
  'distributed-training': '数据并行、模型并行与大规模分布式训练',
  'inference-optimization': '模型压缩、量化加速与推理引擎优化',
  'performance-analysis': '性能瓶颈定位、Profiling 工具与调优策略',
};

/** category → docs/guides 下的子目录（learning-path 在顶层，目录为 ''） */
export const CATEGORY_DIR: Partial<Record<CategorySlug, string>> = {
  prerequisites: '模块一-前置知识',
  'cuda-optimization': '模块二-CUDA编程与算子优化',
  'distributed-training': '模块三-分布式训练',
  'inference-optimization': '模块四-推理优化',
};

/** category → URL 段（沿用 AIInfraGuide 的 Astro 路由前缀） */
export const URL_PREFIX: Record<CategorySlug, string> = {
  'learning-path': 'guides',
  prerequisites: 'prerequisites',
  'cuda-optimization': 'cuda',
  'distributed-training': 'distributed',
  'inference-optimization': 'inference',
  'performance-analysis': 'guides',
};

const PREFIX_TO_CATEGORY: Record<string, CategorySlug> = {
  guides: 'learning-path',
  prerequisites: 'prerequisites',
  cuda: 'cuda-optimization',
  distributed: 'distributed-training',
  inference: 'inference-optimization',
};

/** URL 段反查 category（guides 前缀默认归 learning-path；无匹配时返回 undefined） */
export function categoryFromPrefix(prefix: string): CategorySlug | undefined {
  return PREFIX_TO_CATEGORY[prefix];
}

export function guideUrl(category: CategorySlug, id: string): string {
  return `/aiinfra/${URL_PREFIX[category]}/${id}`;
}

/** 模块分类的主题色（与 AIInfraGuide gradientMap 一致） */
export const CATEGORY_COLORS: Record<CategorySlug, string> = {
  'learning-path': '#3B82F6',
  prerequisites: '#06B6D4',
  'cuda-optimization': '#F59E0B',
  'distributed-training': '#10B981',
  'inference-optimization': '#8B5CF6',
  'performance-analysis': '#F97316',
};

export interface ModuleResource {
  type: string;
  title: string;
  href: string;
  description: string;
}

export interface ModuleMeta {
  title: string;
  description: string;
  color: string;
  tips: string[];
  prerequisites?: string;
  resources?: ModuleResource[];
}

/** 模块落地页元数据（移植自 AIInfraGuide moduleMetadata.ts） */
export const MODULE_METADATA: Partial<Record<CategorySlug, ModuleMeta>> = {
  prerequisites: {
    title: '模块一：前置知识',
    description:
      '涵盖 GPU 架构、编程语言基础、数学基础、Transformer 架构、PyTorch 框架和集合通信等核心前置知识，为后续深入 AI Infra 打好坚实基础。',
    color: '#06B6D4',
    tips: [
      '建议按章节顺序学习，每章内容相对独立但有递进关系',
      '如果已有相关背景知识，可以跳过对应章节直接进入 CUDA 编程模块',
      'Transformer 架构和 PyTorch 框架是后续所有模块的基础，建议重点掌握',
    ],
  },
  'cuda-optimization': {
    title: '模块二：CUDA 编程与算子优化',
    description:
      '从 CUDA 编程入门到经典算子实现（Reduce、GEMM、Softmax、Attention），再到 AI 编译器和性能分析工具链，系统掌握 GPU 编程与算子优化技术。',
    color: '#F59E0B',
    tips: [
      '建议先完成前置知识模块中的 GPU 硬件概论',
      '每个算子实现章节都有配套代码，建议动手实践',
      '性能分析工具链是贯穿整个模块的重要工具，建议尽早熟悉',
    ],
    prerequisites: '前置知识模块（尤其是第5章 GPU 硬件概论）',
    resources: [
      {
        type: '练习平台',
        title: 'CUDA 手撕算子 · 面试练习',
        href: 'https://kkcocoa.github.io/cuda-operator-interview/',
        description:
          '覆盖访存、Reduce、Softmax、Attention、GEMM 等算子的分级手写练习，附提示、自检清单与浏览器内代码编辑器',
      },
      {
        type: '练习平台',
        title: 'LeetGPU',
        href: 'https://leetgpu.com/',
        description:
          'GPU 编程版的 LeetCode，按 easy/medium/hard 分级的算子题库，支持 CUDA、Triton、PyTorch 等多种写法，无需本地 GPU 即可提交运行，可查看 PTX/SASS 与性能排行',
      },
    ],
  },
  'distributed-training': {
    title: '模块三：分布式训练',
    description:
      '从分布式训练总论出发，深入数据并行、ZeRO 系列、张量并行、流水线并行、3D 并行策略，最终通过训练框架实战串联全部知识。',
    color: '#10B981',
    tips: [
      '分布式训练总论提供全局视角，建议首先阅读',
      'ZeRO 系列是理解现代分布式训练的关键，建议重点学习',
      '训练框架实战章节会将前面的理论知识串联起来',
    ],
    prerequisites: '前置知识模块（尤其是第6章 集合通信基础）',
  },
  'inference-optimization': {
    title: '模块四：推理优化',
    description:
      '覆盖 LLM 推理基础、推理引擎核心技术、主流推理框架、量化、Speculative Decoding、PD 解耦架构、端侧推理，以及性能分析与端到端实战。',
    color: '#8B5CF6',
    tips: [
      'LLM 推理基础章节帮助理解推理场景的独特挑战',
      '量化和 Speculative Decoding 是当前最热门的推理优化方向',
      '建议结合主流推理框架（如 vLLM）进行实际部署练习',
      '端侧推理建议在真实设备上同时评估延迟、内存、功耗和精度',
    ],
    prerequisites: '前置知识模块 + CUDA 编程基础',
  },
};

/** 面试公司分级元数据（移植自 AIInfraGuide companyGrouping.ts） */
export const TIER_META: Record<string, { label: string; color: string }> = {
  T0: { label: 'T0 大厂', color: '#EF4444' },
  T1: { label: 'T1 大厂/独角兽', color: '#F59E0B' },
  T2: { label: 'T2 AI 独角兽', color: '#8B5CF6' },
  T3: { label: 'T3 芯片/硬件', color: '#06B6D4' },
  T4: { label: 'T4 车企/自驾', color: '#10B981' },
  T5: { label: 'T5 其他', color: '#6B7280' },
  综合: { label: '综合面经', color: '#3B82F6' },
};

export const TIER_ORDER = ['T0', 'T1', 'T2', 'T3', 'T4', 'T5', '综合'];
