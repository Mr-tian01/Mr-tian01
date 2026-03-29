import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3003;

app.use(cors());
app.use(express.json());

let bookings = [
  {
    id: 9001,
    propertyId: 1001,
    propertyTitle: '万科城精装一居室',
    tenantName: '张三',
    tenantMobile: '13911112222',
    visitTime: '2026-04-01 10:00',
    status: 'pending'
  }
];

app.get('/api/bookings/health', (_, res) => res.json({ service: 'booking', ok: true }));

app.get('/api/bookings', (_, res) => {
  res.json({ total: bookings.length, items: bookings });
});

app.post('/api/bookings', (req, res) => {
  const payload = req.body;
  const booking = {
    id: Date.now(),
    propertyId: Number(payload.propertyId),
    propertyTitle: payload.propertyTitle,
    tenantName: payload.tenantName,
    tenantMobile: payload.tenantMobile,
    visitTime: payload.visitTime,
    status: 'pending'
  };
  bookings = [booking, ...bookings];
  res.status(201).json(booking);
});

app.put('/api/bookings/:id/status', (req, res) => {
  const { status } = req.body;
  bookings = bookings.map((b) =>
    b.id === Number(req.params.id) ? { ...b, status: status || b.status } : b
  );
  res.json({ message: '预约状态更新成功' });
});

app.listen(PORT, () => {
  console.log(`Booking service running at http://localhost:${PORT}`);
});
