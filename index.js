const express = require('express');
const app = express();
app.use(express.json());

// ① Vonageからの着信リクエストを受け取るURL
app.get('/answer', (req, res) => {
  const ncco = [
    {
      "action": "connect",
      "timeout": 20,
      "endpoint": [
        {
          "type": "phone",
          "number": "817040346006" // ★社用スマホの電話番号をテスト用に設定
        }
      ]
    },
    // connectが失敗した場合（話し中やタイムアウト）のアナウンス
    {
      "action": "talk",
      "text": "ただいま電話に出ることができません。恐れ入りますが、しばらく経ってからおかけ直しください。",
      "language": "ja-JP",
      "style": 0
    }
  ];
  res.json(ncco);
});

// ② 通話イベントを受け取るURL
app.post('/events', (req, res) => {
  console.log('Event received:', req.body);
  res.sendStatus(200);
});

// VCR環境で指定されるポートで起動
const port = process.env.VCR_PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});