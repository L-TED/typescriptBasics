import express, { Request } from "express";
const app = express();

app.get("/", (req, res) => {
  const { name, age } = req.query;
  res.json({ name, age });
});

app.get("/user/:id", (req: Request<{ id: string }>, res) => {
  const { id } = req.params;
  res.json({ id });
});

app.get("/coffee/:id", (req: Request<{ id: string }, {}, {}, { size?: string; shots?: string }>, res) => {
  const { size, shots } = req.query;
  res.json({ msg: `샷 ${shots}번 추가한 ${size} 사이즈 음료 나옴` });
});

app.post("/coffee", (req: Request<{}, {}, { name: string; price: number; shots: 1 | 2 | 3 | 4 }>, res) => {
  const { name, price, shots } = req.body;
  res.json({
    msg: `샷 ${shots}번 추가한 ${name} 나옴`,
    price: `${price} 원`,
  });
});

app.listen(3000, () => {
  console.log("ts express 실행");
});
