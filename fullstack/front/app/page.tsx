import Food from "@/Food";

export default function Home() {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <Food name="짜장면" url="http://localhost:3001/jjajang" />
      <Food name="탕수육" url="http://localhost:3001/pork" />
      <Food name="만두" url="http://localhost:3001/dumpling" />
    </div>
  );
}
