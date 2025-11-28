"use client";
import { useEffect, useState } from "react";

type FoodProps = {
  name: string;
  url: string;
};

const Food = ({ name, url }: FoodProps) => {
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    fetch(url)
      .then((v) => v.json())
      .then((v) => setCount((prev) => v.data.count));
  }, []);
  const countUp = async () => {
    await fetch(url, { method: "POST" });
    const res = await fetch(url);
    const data = await res.json();
    setCount((prev) => data.data.count);
  };

  return (
    <>
      <div>
        {name} 개수: {count}개
      </div>
      <button onClick={countUp}>주문</button>
    </>
  );
};

export default Food;
