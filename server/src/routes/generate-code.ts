import { Router, Request, Response } from 'express';
import { textGeneration } from '../services/qianwen.js';

const router = Router();

function getApiConfig(req: Request) {
  return {
    apiBase: req.headers['x-api-base'] as string,
    apiKey: req.headers['x-api-key'] as string,
    visionModel: req.headers['x-vision-model'] as string,
    textModel: req.headers['x-text-model'] as string,
  };
}

router.post('/', async (req: Request, res: Response) => {
  try {
    const { description } = req.body;
    if (!description) {
      res.status(400).json({ error: '缺少文字描述' });
      return;
    }

    const config = getApiConfig(req);
    if (!config.apiBase || !config.apiKey) {
      res.status(400).json({ error: '请先在 API 设置中配置 Base URL 和 Key' });
      return;
    }

    const systemPrompt = `你是一个专业的前端开发工程师。根据UI设计描述，生成对应的HTML和CSS代码。

规则：
1. 代码必须是完整的、可直接在浏览器中渲染的单个HTML文件
2. 使用现代CSS（Flexbox/Grid），不依赖任何外部CSS框架
3. 用中文填充示例文字内容
4. 颜色、间距、字体大小要符合设计描述
5. 响应式设计，美观实用

输出格式：只返回一个完整的HTML文件内容，以<!DOCTYPE html>开头。CSS写在style标签内。不要包含任何解释文字。`;

    const code = await textGeneration(systemPrompt, description, config);
    res.json({ code });
  } catch (error: any) {
    console.error('Code generation error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

export default router;
