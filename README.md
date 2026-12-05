# 🧭 职测 · 你的职业匹配助手

> 把你的性格、技能、偏好告诉我，我来帮你找到最适合的职业方向。

**[在线体验 / Live demo](https://yun1247.github.io/zhi-ce/)**

## Project overview (English)

Zhi-ce is a browser-based career exploration tool. It uses a transparent, rule-based scoring engine to match a short questionnaire against 33 sample career profiles and show a ranked list with a score breakdown. No account or backend is required. Open `index.html` to try it locally.

## 这是什么

职测是一个开源的性格-职业匹配工具。不同于传统职业测评只给笼统建议，职测通过 **多维匹配算法**，把你的性格、兴趣、技能、工作偏好与真实岗位进行量化匹配，输出**匹配度百分比**和详细分析。

### 核心特色

- **🎯 多维度匹配**：性格、兴趣、技能、工作方式和价值观等维度
- **📊 量化结果**：每个职业给出 0-100% 匹配度，附带各维度得分
- **🔍 透明算法**：匹配逻辑完全开源，你可以看到为什么推荐这个职业
- **📱 开箱即用**：纯前端，不需要任何后端，浏览器直接打开
- **🔌 可扩展**：任何人都可以提交 PR 添加更多职业数据

## 快速体验

```bash
# 克隆仓库
git clone https://github.com/yun1247/zhi-ce.git

# 直接用浏览器打开
cd zhi-ce
open index.html   # macOS
start index.html  # Windows
```

不需要安装项目依赖。也可以在仓库目录运行 `python -m http.server 8000`，然后打开 `http://localhost:8000`。

**体验流程**：填写性格滑块，选择技能和兴趣，再设置工作偏好并点击「开始匹配」。结果按综合分排序，展示符合学历筛选条件的前 10 项以及分项得分。答案保存在当前浏览器会话，不需要账号，也不会上传到项目服务器。分数只作职业探索参考，不是录取、就业或薪资预测。

## 技术栈

- 纯前端：HTML5 + CSS3 + Vanilla JS
- 数据格式：JSON（`data/careers.json`）
- 匹配引擎：`engine/matcher.js`（~150 行核心算法）
- 总大小：< 100KB

## 项目结构

```
zhi-ce/
├── index.html           # 主页面
├── css/
│   └── style.css        # 样式
├── js/
│   └── app.js           # 应用逻辑
├── engine/
│   └── matcher.js       # 匹配引擎
├── data/
│   └── careers.json     # 职业数据库
└── README.md
```

## 匹配算法说明

基于**霍兰德六型人格理论** + **关键字匹配**的加权综合算法：

| 维度 | 权重 | 匹配方法 |
|------|------|----------|
| 性格 (RIASEC) | 25% | 六维评分的归一化绝对差 |
| 兴趣 | 20% | 关键词重叠率 |
| 技能 | 20% | 技能覆盖度 |
| 工作方式 | 15% | 偏好匹配 |
| 生活方式 | 10% | 兼容度 |
| 价值观 | 10% | 一致性 |

没有数据的维度不参与计算，其余权重会重新归一化。

## 运行测试

有 Node.js 时可在仓库根目录运行 `node --test tests/matcher.test.cjs`。测试覆盖技能匹配率、总分范围和排序。

## 未来计划

- [ ] 接入更完整的职业数据库（基于 O*NET）
- [ ] 添加详细的职业描述和薪资数据
- [ ] 社区贡献：让用户提交自己的职业和特质数据
- [ ] 支持导出测评报告
- [ ] 支持多语言

## 贡献指南

欢迎提交 Issue 和 PR！

- **添加职业数据**：编辑 `data/careers.json`，按照格式添加新职业
- **改进算法**：优化 `engine/matcher.js` 的匹配逻辑
- **改善 UI**：提交前端改进

## 数据来源

- 职业分类参考 O*NET 标准
- 薪资数据为国内市场参考范围
- 人格模型基于 Holland RIASEC 六型理论

## License

MIT
