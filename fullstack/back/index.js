import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

const menu = {
  jjajang: {
    count: 0,
  },
  pork: {
    count: 0,
  },
  dumpling: { count: 0 },
};

app.get("/all", (req, res) => {
  res.json({ data: menu });
});

app.get("/jjajang", (req, res) => {
  res.json({ data: menu.jjajang });
});
app.post("/jjajang", (req, res) => {
  menu.jjajang.count = menu.jjajang.count + 1;

  res.json({ data: "짜장면 추가" });
});

app.get("/pork", (req, res) => {
  res.json({ data: menu.pork });
});
app.post("/pork", (req, res) => {
  menu.pork.count = menu.pork.count + 1;

  res.json({ data: "탕수육 추가" });
});

app.get("/dumpling", (req, res) => {
  res.json({ data: menu.dumpling });
});
app.post("/dumpling", (req, res) => {
  menu.dumpling.count = menu.dumpling.count + 1;

  res.json({ data: "만두 추가" });
});
app.listen(3001, () => {
  console.log("홍콩반점 오픈");
});
