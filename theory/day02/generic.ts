// generic
type Movie<T> = {
  name: string;
  genre: string[];
  director: T;
  runningTime: number;
};

const movie01: Movie<string> = {
  name: "지금 만나러 갑니다.",
  genre: ["드라마"],
  director: "도이 노부히로",
  runningTime: 132,
};

type ApiResponse<T> = {
  code: 200 | 201 | 400 | 401 | 403 | 404;
  type: string;
  message: string;
  data: T;
};
type Category = {
  id: number;
  name: string;
};
type Tag = {
  id: number;
  name: string;
};
type Pet = {
  id: number;
  category: Category;
  name: string;
  photoUrls: string[];
  tags: Tag;
  status: "available" | "pending" | "sold";
};

const test001: ApiResponse<Pet> = {
  code: 200,
  message: "잘부탁드립니다.",
  type: "GET",
  data: {
    id: 10,
    name: "치즈",
    photoUrls: ["치즈.jpg"],
    category: {
      id: 1,
      name: "3개월",
    },
    status: "available",
    tags: {
      id: 1,
      name: "말티즈",
    },
  },
};

// macdonald
type MacMorningMenuMain =
  | "크리스마스 트러플 치즈 머핀"
  | "베이컨 토마토 에그 머핀"
  | "에그 맥머핀";
type MacMorningMenuSide =
  | "해시 브라운"
  | "애플 파이"
  | "핫 케이크"
  | "스트링 치즈";
type MacMorningMenuBeverage =
  | "아메리카노"
  | "카페라떼"
  | "에스프레소"
  | "스프라이트"
  | "콜라"
  | "환타"
  | "아이스 티"
  | "쉐이크"
  | "오렌지 주스"
  | "생수";

type MacLunchMenuMain =
  | "크리스마스 트러플 치즈 버거"
  | "크리스마스 핫 트러플 치즈 버거"
  | "빅맥";
type MacLunchMenuSide =
  | "감자 튀김"
  | "치즈 스틱"
  | "맥윙"
  | "맥너겟"
  | "코울슬로";
type MacLunchMenuBeverage =
  | "스프라이트"
  | "콜라"
  | "환타"
  | "아이스 티"
  | "쉐이크"
  | "오렌지 주스"
  | "생수";

type MacMorning = MacMorningMenuMain | MacMorningMenuSide;
type MacLunch = MacLunchMenuMain | MacLunchMenuSide;
type MacMain = MacMorningMenuMain | MacLunchMenuMain;
type MacSide = MacMorningMenuSide | MacLunchMenuSide;
// type MacBeverage = MacMorningMenuBeverage | MacLunchMenuBeverage;

type MacDonald<T extends MacMain, U extends MacSide> = {
  main: T;
  side: U;
  beverage: string;
};

// type MatchingSide<T> = T extends MacMorning
//   ? MacMorningMenuSide
//   : T extends MacLunch
//   ? MacLunchMenuSide
//   : never;

const MorningA: MacDonald<MacMorningMenuMain, MacMorningMenuSide> = {
  main: "베이컨 토마토 에그 머핀",
  side: "해시 브라운",
  beverage: "사이다",
};
const LunchA: MacDonald<MacLunchMenuMain, MacLunchMenuSide> = {
  main: "크리스마스 트러플 치즈 버거",
  side: "맥너겟",
  beverage: "사이다",
};

// 조건부 타입
type Food<T> = T extends "뜨거움" ? "뜨거운 음식" : "차가운 음식";

const riceCake: Food<"차가움"> = "차가운 음식";
const udon: Food<"뜨거움"> = "뜨거운 음식";

type Japan<T> = T extends "도쿄" ? "수도" : "비수도";

const tokyo: Japan<"도쿄"> = "수도";
const osaka: Japan<"오사카"> = "비수도";

type MainFood<T> = T extends "메인"
  ? { main: string; price: number }
  : { sub: string; price: number };

const friedEggs: MainFood<"메인"> = { main: "계란후라이", price: 2000 };
const gimchi: MainFood<"사이드"> = { sub: "볶음김치", price: 5000 };
