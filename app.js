import express from 'express';
import { Router } from 'express';
import userRouter from './routes/userRouter.js';
import router from './routes/index.js';  // 'index.js'로 부터 모든 routers를 가져옴.

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());  // express가 json을 해독할 수 있도록 함 (post 가능)
                          // body parameter를 쓰기 위해서

app.use('/', router); // 

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
