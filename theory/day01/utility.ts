// utility
type Lunch = "불고기덮밥" | "제육덮밥" | "돈까스정식" | "얼큰해장국";

type LunchMenu = Extract<Lunch, "돈까스정식" | "얼큰해장국">;
type LunchMenuRest = Exclude<Lunch, LunchMenu>;
type 짱구등장인물 =
  | "짱구"
  | "짱아"
  | "봉미선"
  | "신형만"
  | "철수"
  | "맹구"
  | "훈이"
  | "유리"
  | "수지"
  | "채성아"
  | "나미리"
  | "이슬";
type 짱구가족 = Extract<짱구등장인물, "짱구" | "짱아" | "봉미선" | "신형만">;
type 떡잎방범대 = Extract<
  짱구등장인물,
  "짱구" | "철수" | "맹구" | "훈이" | "유리"
>;
type 중복인물 = Extract<짱구가족, 떡잎방범대>;
type A = Exclude<짱구가족, Extract<짱구가족, 떡잎방범대>>;
type B = Exclude<떡잎방범대, Extract<짱구가족, 떡잎방범대>>;
type 비주요 = A | B;
type 그외 = Exclude<짱구등장인물, 짱구가족 | 떡잎방범대>;

// Pick, omit

type Bread = { bread: "플랫" | "파마산" | "오레가노" | "오트" };
type Cheese = { cheese: ("슈레드" | "모짜렐라" | "아메리칸")[] };
type Topping = {
  topping: ("고기" | "새우" | "오믈렛" | "아보카도" | "에그마요")[];
};
type Vegetable = {
  vegetable: (
    | "양상추"
    | "토마토"
    | "오이"
    | "파프리카"
    | "할라피뇨"
    | "피클"
  )[];
};
type Source = {
  source: (
    | "렌치"
    | "스위트칠릿"
    | "핫칠리"
    | "바베큐"
    | "후추"
    | "올리브오일"
  )[];
};
type subway = Bread & Cheese & Topping & Vegetable & Source;

type subwayWOSource = Omit<subway, "source">;
type subwayWOVegetable = Omit<subway, "vegetable">;

type Students = {
  name: string;
  age: number;
  major: string;
};

type Test = Pick<Students, "name" | "age">;
type Test1 = Omit<Students, "major">;
