type Size = "Small" | "Medium" | "Large";
type Concept = "Potato" | "Sweet-Potato" | "CreamCheese" | "Hot-Crispy-Chicken";
type Pizza = `${Size}-${Concept}-pizza`;

const domino: Pizza = "Large-Potato-pizza";

const mackPizza = (pizza: Pizza) => {
  if (pizza == "Small-Hot-Crispy-Chicken-pizza") {
    console.log("스몰 핫 크리스피 치킨 피자");
  }
  return domino;
};

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";
type EndPoint = "Posts" | "Comments" | "Users";
type API = `api/${EndPoint}`;
const test: API = "api/Comments";

type Student = `javascript-${string}`;
const nameZ: Student = "javascript-김철수";
