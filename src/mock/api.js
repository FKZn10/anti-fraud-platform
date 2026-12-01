import axios from 'axios'

const mockData = {
  knowledgeList: [
    {
      id: 1,
      type: '电信诈骗',
      title: '常见电信网络诈骗类型全面解析',
      desc: '电信网络诈骗是当前高发犯罪形式，骗子利用电话、短信、社交软件等渠道，编造虚假信息、伪造身份，精准诱导受害人转账汇款。',
      tips: '陌生来电不轻信、未知链接不点击、个人信息不泄露、转账汇款多核实。'
    },
    {
      id: 2,
      type: '校园反诈',
      title: '大学生高频诈骗套路与防范指南',
      desc: '学生易被刷单返利、校园贷、兼职押金、游戏账号交易、冒充老师收费等骗局盯上。',
      tips: '拒绝网络刷单、远离非法网贷、兼职先交钱全是骗局。'
    }
  ],
  casesList: [
    {
      id: 1,
      tag: '充值返利诈骗',
      title: '女子被诱导线下送30万现金，返利实为骗局',
      date: '2025-04-21',
      source: '公安网通报',
      desc: '被“充值返利”平台诱导多次送现金，后以账户冻结要求继续充值。',
      warning: '凡是要求线下送现金、黄金的返利，100%诈骗！'
    },
    {
      id: 2,
      tag: '冒充客服退费',
      title: '女子欲买12万黄金走流水，店员及时劝阻',
      date: '2025-04-23',
      source: '央视新闻',
      desc: '冒充客服谎称退费，诱导购买黄金刷流水。',
      warning: '官方退费绝不要求买黄金、共享屏幕！'
    }
  ],
  questionBank: [
    {
      id: 1,
      question: '接到陌生电话称你涉嫌洗钱，让转入安全账户应该？',
      options: ['A. 立即转账', 'B. 挂断拨打96110核实', 'C. 提供银行卡信息', 'D. 和对方辩解'],
      answer: 1,
      analysis: '公检法不会电话办案，无安全账户。'
    },
    {
      id: 2,
      question: '网络刷单小额返利诱惑你做大额单，应该？',
      options: ['A. 继续做单', 'B. 立即停止，刷单都是诈骗'],
      answer: 1,
      analysis: '刷单本身违法，全是杀猪盘套路。'
    },
    {
      id: 3,
      question: '短信称快递丢失发链接理赔，应该？',
      options: ['A. 点链接填信息', 'B. 官方渠道核实不点链接'],
      answer: 1,
      analysis: '陌生链接多为钓鱼盗号。'
    },
    {
      id: 4,
      question: '网恋对象以家人生病借钱，应该？',
      options: ['A. 直接转账', 'B. 不轻易转账核实身份'],
      answer: 1,
      analysis: '网恋借钱多为杀猪盘诈骗。'
    },
    {
      id: 5,
      question: '陌生冒充老师私发缴费账号，应该？',
      options: ['A. 直接转账', 'B. 联系学校官方核实'],
      answer: 1,
      analysis: '学校收费不走私人账户。'
    }
  ],
  fraudTypes: [
    '电信诈骗', '刷单返利诈骗', '校园贷/培训贷诈骗',
    '冒充客服/退费诈骗', '网恋杀猪盘', '游戏交易诈骗',
    '投资理财诈骗', '其他诈骗类型'
  ]
}

export const getKnowledgeList = () => Promise.resolve({ data: mockData.knowledgeList })
export const getCasesList = () => Promise.resolve({ data: mockData.casesList })
export const getRandomQuestions = () => {
  const shuffled = [...mockData.questionBank].sort(() => 0.5 - Math.random())
  return Promise.resolve({ data: shuffled.slice(0, 5) })
}
export const getFraudTypes = () => Promise.resolve({ data: mockData.fraudTypes })
export const checkAiRisk = (text) => {
  const keywords = ['刷单', '返利', '安全账户', '转账', '解冻', '黄金流水', '投资', '杀猪盘']
  const riskWords = keywords.filter(k => text.includes(k))
  let result = {
    riskLevel: '低风险',
    suggestion: '未检测到明显诈骗风险，仍需保持警惕。'
  }
  if (riskWords.length >= 2) {
    result = { riskLevel: '高风险', suggestion: `检测到高危关键词：${riskWords.join('、')}，极大概率诈骗，请勿转账！` }
  } else if (riskWords.length === 1) {
    result = { riskLevel: '中风险', suggestion: `检测到敏感词${riskWords[0]}，请谨慎核实，拒绝私下转账。` }
  }
  return Promise.resolve({ data: result })
}
