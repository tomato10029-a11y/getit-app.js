import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

// 기본 라우트
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

// JSON 응답 예시 -> 해당 경로로 요청을 하면 -> status(200)을 보내주고, json 즉 body는 아래를 보내줌
app.get('/api/status', (req, res) => {
  res.status(200).json({ status: 'hello', timestamp: Date.now() });
});

app.get('/hello', (req, res) => {
  res.status(200).json({status: '안녕하세요, Express!'});
});

app.get('/api/time', (req, res) => {
  const now = new Date();
  const time = now.getFullYear() + '-' +
    String(now.getMonth() + 1).padStart(2, '0') + '-' +
    String(now.getDate()).padStart(2, '0') + ' ' + // 한 자리 숫자를 01, 09 이런 형태로 zero-padding해서 가져옴
    String(now.getHours()).padStart(2, '0') + ':' +
    String(now.getMinutes()).padStart(2, '0') + ':' +
    String(now.getSeconds()).padStart(2, '0');

  res.status(200).json({ time });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
