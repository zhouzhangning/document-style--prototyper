# Document Style Prototyper

面向优秀文档模板沉淀的本地工作台。它可以把优秀 PDF/方案书/报告截图拆解成结构化风格规则，再用这些规则生成 A4 文档预览、样本文案和可复用 CSS/Tailwind 配置。

## 适合的使用方式

1. 收集优秀文档样例：封面页、目录页、正文页、表格页、方案图页。
2. 在“风格拆解”里上传截图或输入文字描述，让视觉模型提取配色、字体、页眉页脚、分割线和留白规则。
3. 在“细节微调”里调整颜色、字体、标题层级、页眉页脚和强调线。
4. 在“模拟商业文本内容生成器”里生成技术方案书、白皮书、产品手册等样本文案。
5. 在“资产导出”里复制 CSS/Tailwind 配置，沉淀为自己的模板资产。

## 模型接入策略

项目后端使用 OpenAI-compatible Chat Completions 接口，不绑定 Gemini。只要服务商兼容 OpenAI 格式，就可以通过环境变量切换。

- 文本生成：DeepSeek、通义千问、OpenAI、硅基流动等。
- 截图风格分析：需要视觉模型，例如 Qwen-VL、InternVL、OpenAI 多模态模型等。
- 推荐做法：文本模型和视觉模型分开配置，文本用便宜稳定的模型，视觉用支持图片理解的模型。

## 本地运行

```bash
npm install
copy .env.example .env.local
npm run dev
```

默认访问：

```text
http://localhost:3000
```

## 环境变量

在 `.env.local` 中配置：

```env
API_KEY="YOUR_TEXT_MODEL_API_KEY"
API_BASE_URL="https://api.deepseek.com"
TEXT_MODEL="deepseek-chat"

VISION_API_KEY="YOUR_VISION_MODEL_API_KEY"
VISION_API_BASE_URL="https://api.siliconflow.cn/v1"
VISION_MODEL="Qwen/Qwen2.5-VL-72B-Instruct"
```

如果同一个服务商同时支持文本和视觉模型，可以只配置一套 key，并让视觉配置复用文本配置。

## 常用命令

```bash
npm.cmd run lint
npm run build
npm run dev
```

> Windows PowerShell 如果禁止运行 `npm.ps1`，请使用 `npm.cmd`。

## 当前定位

这个项目不是最终的 Word 模板生产系统，而是“文档风格研究和模板资产沉淀工具”。后续更适合继续补充：

- 工业设备技术方案书模板
- 视觉检测/光学筛选方案书模板
- 客户汇报版式模板
- 验收报告和测试报告模板
- Word/WPS 样式导出能力
