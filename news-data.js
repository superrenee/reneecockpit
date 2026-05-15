// news-data.js — 早报舱数据源
// 更新此文件后，在 news.html 中点击「刷新」即可生效
// 最后更新：2026-05-11

window.NEWS_DATA_VERSION = '2026-05-11';

window.TODAY_HEADLINES = [
  { rank: 1, tag: '🌐 外交', tagColor: '#00b4d8', text: '中美经贸磋商5月12-13日在韩国举行，何立峰率团与美方磋商', url: 'https://finance.sina.com.cn/roll/2026-05-10/doc-inhxmqrz2452978.shtml' },
  { rank: 2, tag: '📊 经济', tagColor: '#00b4d8', text: '前4个月我国进出口同比增长14.9%，延续两位数强劲增长', url: 'https://finance.sina.com.cn/roll/2026-05-11/doc-inhxmzfy2721164.shtml' },
  { rank: 3, tag: '🤖 AI大事', tagColor: '#a78bfa', text: '中国移动发布AI-eSIM：把AI能力打包进SIM卡，瞄准AI玩具和智能穿戴', url: 'https://www.firecat-web.com/daily-news/8116' },
  { rank: 4, tag: '🌐 外交', tagColor: '#e87ba7', text: '中国驻英大使严正交涉英方涉港所谓"裁决"：莫须有罪名，典型政治闹剧', url: 'https://finance.sina.com.cn/wm/2026-05-10/doc-inhxmkkc2527460.shtml' },
  { rank: 5, tag: '📡 科技', tagColor: '#c9a84c', text: 'WorkBuddy领跑国内PC端AI办公智能体赛道，月访问量和增速双第一', url: 'https://www.163.com/dy/article/KSD2AN3F05568W0A.html' }
];

window.NEWS_DATA = [

  // 🤖 AI动态
  { id: 1, category: 'ai', tag: '🤖 AI动态', cardAccent: '#00b4d8',
    title: '中国移动发布AI-eSIM：避开手机战场，主打AIoT设备',
    desc: '5月8日，中国移动在移动云大会发布AI-eSIM技术。核心卖点：能实时调度云端模型的"智能大脑"+硬件级数字身份。目标场景为AI玩具、智能手表、AI眼镜等自身算力弱、缺乏账号体系的物联网设备。本质是通过网络远程调用云端AI，SIM卡本身并无算力。对中国移动来说，这是对SIM卡的第三次"进攻"——前两次NFC-SIM和超级SIM卡都失败了。',
    source: '火猫资讯/虎嗅', time: '2026-05-08', url: 'https://www.firecat-web.com/daily-news/8116' },
  { id: 2, category: 'ai', tag: '🤖 AI动态', cardAccent: '#00b4d8',
    title: '2026移动云大会苏州举办：发布算力新动能行动计划和MoMA模型平台',
    desc: '5月7-9日，中国移动2026移动云大会在苏州召开。发布算力新动能行动计划、移动模型服务平台MoMA、移动版智能体框架MobileClaw等创新成果，聚焦算网融合与AI产业落地。AI-eSIM、智算中心和AI Agent生态成为大会三大亮点。',
    source: '新浪财经/环球网', time: '2026-05-08', url: 'https://finance.sina.com.cn/jjxw/2026-05-08/doc-inhxemqi4452320.shtml' },
  { id: 3, category: 'ai', tag: '🤖 AI动态', cardAccent: '#00b4d8',
    title: 'WorkBuddy领跑国内PC端AI办公智能体赛道，月访问量和增速双第一',
    desc: '据中国办公智能体平台市场研究报告2026显示，腾讯WorkBuddy在国内PC端AI原生办公智能体市场中月访问量和环比增速位列第一。WorkBuddy不仅能对话还能自主执行：读取文件、批量处理、生成文档/表格/PPT、数据深度分析等，支持连接微信/企微/QQ远程遥控。',
    source: '网易', time: '2026-05-08', url: 'https://www.163.com/dy/article/KSD2AN3F05568W0A.html' },
  { id: 4, category: 'ai', tag: '🤖 AI动态', cardAccent: '#00b4d8',
    title: '腾讯上调CodeBuddy和WorkBuddy订阅价格，企业旗舰版涨至198元/人/月',
    desc: '腾讯云4月28日发布公告，5月15日起执行新计费方案。企业旗舰版从78元涨至198元/人/月，企业专享版从158元涨至316元/人/月。腾讯称因产品功能不断丰富和用户权益升级，综合评估后调整。对重度用户建议趁涨价前续费。',
    source: '财新', time: '2026-04-29', url: 'https://companies.caixin.com/2026-04-29/102439014.html' },

  // ⚖️ 劳动法
  { id: 5, category: 'labor', tag: '⚖️ 劳动法', cardAccent: '#c9a84c',
    title: '5月新规：社保缴费基数须按实际工资申报，本人签字确认，"按最低缴"行不通了',
    desc: '5月1日起，上海、河南、江苏、安徽、青海等多地同步执行社保缴费新规：用人单位须按职工实际工资申报缴费基数，且须经职工本人签字确认。灵活就业者参保的户籍门槛也同步拆除。"第六险"（长期护理险）开始在部分城市上线。',
    source: '腾讯新闻', time: '2026-05-04', url: 'https://news.qq.com/rain/a/20260504A04FN900' },
  { id: 6, category: 'labor', tag: '⚖️ 劳动法', cardAccent: '#c9a84c',
    title: '试用期不再是压榨期：工资≥正式工资80%，入职30天内必须交社保',
    desc: '2026年5月起，试用期新规全面落地：试用期工资不得低于本单位相同岗位最低档工资的80%；入职30天内必须缴纳社保；同一员工只能约定一次试用期。违规企业将面临劳动监察重罚。',
    source: '网易新闻', time: '2026-05-05', url: 'https://www.163.com/dy/article/KS64KSCN0556LCG0.html' },
  { id: 7, category: 'labor', tag: '⚖️ 劳动法', cardAccent: '#c9a84c',
    title: '2026劳动仲裁新规：举证责任倒置，企业"考勤记录丢失"再也不能逃避责任',
    desc: '2026年4月1日起，全国劳动仲裁统一执行举证责任倒置升级规则：与争议事项有关的证据属于用人单位掌握管理的，用人单位应当提供；不提供的，应当承担不利后果。',
    source: '头条', time: '2026-04-02', url: 'https://www.toutiao.com/article/7624049987520823846/' },

  // 📋 政策民生
  { id: 8, category: 'policy', tag: '📋 政策民生', cardAccent: '#a78bfa',
    title: '前4个月我国进出口16.23万亿元，同比增长14.9%，延续强劲增势',
    desc: '海关总署5月9日发布数据：前4个月货物贸易进出口总值16.23万亿元，同比增长14.9%。4月进出口4.38万亿元，同比增长14.2%，较上月加快5个百分点。出口增长9.8%，进口增长20.6%。专家预计外贸二季度仍会保持增长态势，对跨境贸易从业者是利好信号。',
    source: '新浪财经', time: '2026-05-11', url: 'https://finance.sina.com.cn/roll/2026-05-11/doc-inhxmzfy2721164.shtml' },
  { id: 9, category: 'policy', tag: '📋 政策民生', cardAccent: '#a78bfa',
    title: '2026世界数字教育大会5月11-13日在杭州举办，AI教育伦理框架将发布',
    desc: '教育部与浙江省政府将于5月11-13日在杭州举办2026世界数字教育大会。将发布《中国智慧教育发展报告2025-2026》《全球数字教育发展指数2026》《AI教育伦理参考框架》等8项成果，中国智慧教育平台将升级推出全球AI教育服务平台。',
    source: '新华网/教育部', time: '2026-05-11', url: 'https://education.news.cn/20260507/9d567380459142998f88c533d7a05596/c.html' },
  { id: 10, category: 'policy', tag: '📋 政策民生', cardAccent: '#a78bfa',
    title: '北京5月1日起全面禁售无人机，大疆回应称将基于实际情况调整渠道策略',
    desc: '5月1日起，《北京市无人驾驶航空器管理规定》正式施行，线上线下一律禁止向北京行政区域内销售、出租无人机及核心部件。大疆方面回应称后续将基于实际情况进行市场渠道策略调整。',
    source: '财新', time: '2026-04-29', url: 'https://companies.caixin.com/2026-04-29/102439014.html' },

  // 🌐 大事件
  { id: 11, category: 'event', tag: '🌐 大事件', cardAccent: '#e87ba7',
    title: '中美经贸磋商5月12-13日在韩国举行，何立峰率团赴韩',
    desc: '经中美双方商定，中共中央政治局委员、国务院副总理何立峰将于5月12-13日率团赴韩国与美方举行经贸磋商。双方将以两国元首釜山会晤及历次通话重要共识为引领，就彼此关心的经贸问题开展磋商。这是继4月30日视频通话后的首次面对面磋商。',
    source: '新浪财经/商务部', time: '2026-05-11', url: 'https://finance.sina.com.cn/roll/2026-05-10/doc-inhxmqrz2452978.shtml' },
  { id: 12, category: 'event', tag: '🌐 大事件', cardAccent: '#e87ba7',
    title: '中国驻英大使严正交涉：英方涉港所谓"裁决"是莫须有罪名，典型政治闹剧',
    desc: '5月8日，中国驻英国大使郑泽光约见英国外交发展部官员，就英国法院对香港经贸办雇员等两名在英中国公民的所谓"裁决"进一步提出严正交涉。郑泽光指出，英方以莫须有罪名抓捕起诉在英中国公民，滥用法律、操弄司法程序将其定罪，是典型的政治闹剧。',
    source: '新浪财经', time: '2026-05-10', url: 'https://finance.sina.com.cn/wm/2026-05-10/doc-inhxmkkc2527460.shtml' },
  { id: 13, category: 'event', tag: '🌐 大事件', cardAccent: '#e87ba7',
    title: '特朗普称伊朗和平提议"完全不可接受"，全球油价应声大涨',
    desc: '当地时间5月10日，特朗普在其社交媒体发文表示，他读了伊朗发来的回应，"这完全不可接受"。此前伊朗已通过巴基斯坦调解方向美方正式提交对美国结束战争方案的回应。中东局势紧张升级，全球油价应声大涨。',
    source: '新浪财经', time: '2026-05-11', url: 'https://finance.sina.com.cn/jjxw/2026-05-11/doc-inhxnfpz0794560.shtml' },

  // 💼 WorkBuddy
  { id: 14, category: 'work', tag: '💼 WorkBuddy', cardAccent: '#52c9a4',
    title: '早报舱5月11日刷新：新增中美经贸磋商、AI-eSIM、外贸数据等热点',
    desc: '本周早报新增内容：中国移动AI-eSIM发布解读、WorkBuddy领跑办公智能体赛道、前4月外贸数据同比增长14.9%、中美5月12日韩国经贸磋商、世界数字教育大会杭州开幕等。AI-eSIM核心结论：SIM卡本身没有算力，本质是连接+身份+云端调度通道。',
    source: 'WorkBuddy', time: '2026-05-11', url: '#' },
  { id: 15, category: 'work', tag: '💼 WorkBuddy', cardAccent: '#52c9a4',
    title: '提醒：腾讯AI智能体5月15日起涨价，CodeBuddy和WorkBuddy均有调整',
    desc: '企业旗舰版从78元涨至198元/人/月（涨153%），企业专享版从158元涨至316元/人/月（涨100%）。个人用户如正在使用免费额度，暂时不受影响。如需升级，建议在涨价前操作。',
    source: '财新', time: '2026-05-11', url: 'https://companies.caixin.com/2026-04-29/102439014.html' },

];
