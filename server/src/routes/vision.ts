import { Router, Request, Response } from 'express';
import { visionAnalysis } from '../services/qianwen.js';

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
    const { image } = req.body;
    if (!image) {
      res.status(400).json({ error: '缺少图片数据' });
      return;
    }

    const config = getApiConfig(req);
    if (!config.apiBase || !config.apiKey) {
      res.status(400).json({ error: '请先在 API 设置中配置 Base URL 和 Key' });
      return;
    }

    const prompt = `请详细描述这张图片的UI设计，包括：
1. 整体布局结构（如：顶部导航栏、侧边栏、主内容区等）
2. 配色方案（主色调、背景色、文字颜色等）
3. 各个UI组件的类型和位置（按钮、输入框、卡片、列表等）
4. 文字内容和排版
5. 间距和对齐方式
6. 圆角、阴影等视觉细节

请用中文描述，要足够详细，以便根据此描述还原出HTML/CSS代码。`;

    const description = await visionAnalysis(image, prompt, config);
    res.json({ description });
  } catch (error: any) {
    console.error('Vision API error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

export default router;
