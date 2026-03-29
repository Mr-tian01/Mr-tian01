import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const users = [
  { id: 1, mobile: '13800000000', password: '123456', role: 'admin', name: '系统管理员' },
  { id: 2, mobile: '13900000000', password: '123456', role: 'tenant', name: '测试租客' }
];

app.get('/api/users/health', (_, res) => res.json({ service: 'user', ok: true }));

app.post('/api/users/login', (req, res) => {
  const { mobile, password } = req.body;
  const user = users.find((u) => u.mobile === mobile && u.password === password);
  if (!user) return res.status(401).json({ message: '手机号或密码错误' });
  const token = `mock-token-${user.id}-${Date.now()}`;
  return res.json({ token, user: { id: user.id, role: user.role, name: user.name, mobile: user.mobile } });
});

app.listen(PORT, () => {
  console.log(`User service running at http://localhost:${PORT}`);
});
