import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

let properties = [
  {
    id: 1001,
    title: '万科城精装一居室',
    district: '朝阳区',
    metro: '10号线-团结湖',
    rent: 5200,
    area: 48,
    tags: ['近地铁', '可养宠物'],
    status: 'online',
    cover: 'https://picsum.photos/seed/house1/600/400'
  },
  {
    id: 1002,
    title: '望京两居南北通透',
    district: '朝阳区',
    metro: '14号线-望京',
    rent: 7800,
    area: 82,
    tags: ['精装修', '电梯房'],
    status: 'online',
    cover: 'https://picsum.photos/seed/house2/600/400'
  }
];

app.get('/api/properties/health', (_, res) => res.json({ service: 'property', ok: true }));

app.get('/api/properties', (req, res) => {
  const { district, minRent, maxRent } = req.query;
  let list = properties;
  if (district) list = list.filter((p) => p.district.includes(district));
  if (minRent) list = list.filter((p) => p.rent >= Number(minRent));
  if (maxRent) list = list.filter((p) => p.rent <= Number(maxRent));
  return res.json({ total: list.length, items: list });
});

app.get('/api/properties/:id', (req, res) => {
  const item = properties.find((p) => p.id === Number(req.params.id));
  if (!item) return res.status(404).json({ message: '房源不存在' });
  return res.json(item);
});

app.post('/api/properties', (req, res) => {
  const body = req.body;
  const newProperty = {
    id: Date.now(),
    title: body.title,
    district: body.district,
    metro: body.metro,
    rent: Number(body.rent),
    area: Number(body.area),
    tags: body.tags || [],
    status: 'online',
    cover: body.cover || 'https://picsum.photos/seed/newhouse/600/400'
  };
  properties = [newProperty, ...properties];
  return res.status(201).json(newProperty);
});

app.put('/api/properties/:id/status', (req, res) => {
  const { status } = req.body;
  properties = properties.map((p) =>
    p.id === Number(req.params.id) ? { ...p, status: status || 'offline' } : p
  );
  return res.json({ message: '状态更新成功' });
});

app.listen(PORT, () => {
  console.log(`Property service running at http://localhost:${PORT}`);
});
