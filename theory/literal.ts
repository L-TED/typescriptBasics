// // literal & alias
// // const pizza: "포테이토피자" | "치즈피자" = "치즈피자";

// type Bread = { bread: "플랫" | "파마산" | "오레가노" | "오트" };
// type Cheese = { cheese: ("슈레드" | "모짜렐라" | "아메리칸")[] };
// type Topping = {
//   topping: ("고기" | "새우" | "오믈렛" | "아보카도" | "에그마요")[];
// };
// type Vegetable = {
//   vegetable: (
//     | "양상추"
//     | "토마토"
//     | "오이"
//     | "파프리카"
//     | "할라피뇨"
//     | "피클"
//   )[];
// };
// type Source = {
//   source: (
//     | "렌치"
//     | "스위트칠릿"
//     | "핫칠리"
//     | "바베큐"
//     | "후추"
//     | "올리브오일"
//   )[];
// };

// type subway = Bread & Cheese & Topping & Vegetable & Source;

// const menu1: subway = {
//   bread: "오트",
//   cheese: ["모짜렐라"],
//   topping: ["고기", "새우", "오믈렛"],
//   vegetable: ["양상추", "피클"],
//   source: ["렌치"],
// };
// const menu2: subway = {
//   bread: "파마산",
//   cheese: ["슈레드"],
//   topping: ["새우", "오믈렛"],
//   vegetable: ["양상추"],
//   source: ["렌치"],
// };
