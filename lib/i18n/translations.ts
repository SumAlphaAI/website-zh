export type Language = 'zh';

export const translations = {
  zh: {
    nav: {
      home: '首页',
      ecosystem: '生态系统',
      features: '核心功能',
      capabilities: '核心能力',
      contact: '联系我们',
      launchApp: '启动应用',
    },
    hero: {
      title: 'SumAlpha',
      slogan: '聚合一切 Alpha',
      description: '连接 Web2 与 Web3 的自动化资管矩阵。基于 AaaS (Agent as a Service) 架构，我们通过 MCP 数据感知与模块化技能 (Skills) 聚合全市场策略，依托“四人战队” (The Quad-Squad) 智能体协作，为您实现收益最大化。',
      getStarted: '立即开始',
      readDocs: '阅读文档',
    },
    features: {
      description: '从稳健收益到 Alpha 探索，SumAlpha 提供完整的资产管理矩阵。',
    },
    valueProp: {
      yield: {
        title: 'SumAlpha Basic',
        subtitle: '核心底座 (免费版)',
        description: '内置于桌面端的自动化工具，专注低风险稳定复利。提供 Staking、Lending 等基础收益管理。',
        list: [
          '自动复利机制',
          '利率套利借贷',
          '稳定币锚定守护',
        ],
      },
      alpha: {
        title: 'SumAlpha Pro',
        subtitle: '全资产 AaaS (付费版)',
        description: '进阶 Agent as a Service 平台，解锁 Python Sidecar，专注跨市场套利、高频策略与智能体深度协作。',
        list: [
          '跨市场套利策略',
          'AI 因子挖掘 (Python Sidecar)',
          '“四人战队”智能体协作',
        ],
      },
    },
    ecosystem: {
      title: '生态架构',
      subtitle: '数据感知 (MCP) + 策略逻辑 (Skills) + 执行运行时 (LoongClaw)',
      layers: {
        perception: {
          title: '感知层 (Perception)',
          desc: '充当智能体的“眼睛”。通过 MCP 协议实时获取链上节点、DeFi 聚合器及 Web2 市场数据。',
        },
        skills: {
          title: '技能层 (Skills)',
          desc: '基于 Feature Toggle 灵活管理技能。包含 Rust Core 实现的基础技能与 Python Sidecar 实现的高级技能。',
        },
        execution: {
          title: '执行层 (Execution)',
          desc: '双端交付充当智能体的“手”。通过 SumAlpha Desktop 和 Web AaaS 进行安全执行。',
        },
      },
    },
    agents: {
      title: '“四人战队” (The Quad-Squad)',
      subtitle: '人机共管与智能协作',
      alice: {
        name: 'Alice',
        role: '情报官 (感知层)',
        desc: '负责数据清洗、舆情监控与叙事追踪。战队的“眼睛”。',
      },
      bob: {
        name: 'Bob',
        role: '策略分析师 (技能层)',
        desc: '负责策略计算、因子挖掘与代码进化。战队的“大脑”。',
      },
      cindy: {
        name: 'Cindy',
        role: '风控官 (技能层)',
        desc: '负责一票否决式审查、回测仿真与风险控制。战队的“良知”。',
      },
      david: {
        name: 'David',
        role: '交易员 (执行层)',
        desc: '负责交易执行、滑点控制与 Gas 优化。战队的“双手”。',
      },
    },
    capabilities: {
      title: '核心能力',
      subtitle: 'SumAlpha 能做什么',
      phases: {
        perception: {
          title: '感知',
          subtitle: '全域市场感知',
          desc: '实时获取全球金融数据并深度解析宏观叙事与网络舆情。',
          features: [
            '全球金融数据实时获取',
            '宏观叙事与网络舆情分析',
            '复杂文档结构化提取',
            '市场早报自动生成与推送'
          ]
        },
        analysis: {
          title: '分析',
          subtitle: '智能分析决策',
          desc: '内置从基础指标到高级策略回测、自动因子挖掘的研究工具。',
          features: [
            '专业级量化策略回测',
            '市场价格趋势预测',
            '深度研发与因子自动挖掘',
            '一键生成多维深度研报'
          ]
        },
        execution: {
          title: '执行',
          subtitle: '全自动交易执行',
          desc: '打通传统金融与去中心化市场，支持多资产智能路由与跨链调度。',
          features: [
            '中心化与去中心化交易打通',
            '多资产跨链自动调度',
            '早期高赔率资产发现与狙击',
            '跨市场智能订单路由'
          ]
        },
        risk: {
          title: '风控',
          subtitle: '极客级风控安全',
          desc: '所有交易提案均由独立风控大脑进行多维压力测试与冲突仲裁。',
          features: [
            '一票否决式智能风控审查',
            '交易提案多维压力测试',
            '策略执行物理级安全沙箱',
            '极端行情自动降级保护'
          ]
        }
      }
    },
    cta: {
      title: '准备好最大化您的 Alpha 收益了吗？',
      descriptionLine1: '加入自动化资产管理革命。',
      descriptionLine2: '立即开始使用 SumAlpha Desktop 或申请 SumAlpha Pro 访问权限。',
      download: '下载 SumAlpha Desktop',
      contact: '联系销售',
    },
    footer: {
      copyright: '© 2026 SumAlpha. 版权所有。',
      privacy: '隐私政策',
      terms: '服务条款',
    },
  },
};
