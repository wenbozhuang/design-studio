import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import visionRouter from './routes/vision.js';
import generateCodeRouter from './routes/generate-code.js';
import reverseRouter from './routes/reverse.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.use('/api/vision', visionRouter);
app.use('/api/generate-code', generateCodeRouter);
app.use('/api/reverse', reverseRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
