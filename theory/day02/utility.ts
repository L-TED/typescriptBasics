type CoffeeMenu = {
  name: string;
  price: number;
  shots?: number; // ? 붙이면 옵셔널하게 바뀜(넣어도, 안넣어도 상관 없음)
};
const coffee1: CoffeeMenu = { name: "라떼", price: 5000 };

type CoffeeMenuOptional = Partial<CoffeeMenu>; // Partial은 모든 키를 옵셔널하게 바꿈
type CoffeeMenuRequired = Required<CoffeeMenu>; // Required는 모든 키를 필수로 바꿈
type CoffeeMenuPick = Pick<CoffeeMenu, "name" | "price">; // Pick은 특정 키만 선택함
type CoffeeMenuOmit = Omit<CoffeeMenu, "shots">; // Omit은 특정 키만 제외함
type CoffeeMenuOptional1 = Partial<Omit<CoffeeMenu, "shots">>;
// Partial은 타입 변수의 모든 키를 변경하므로 일부 키만 쓰기 위해 Omit과 혼합해 사용

type EOrI = "E" | "I";
type SOrN = "S" | "N";
type TOrF = "T" | "F";
type JOrP = "J" | "P";

type MBTI = `${EOrI}${SOrN}${TOrF}${JOrP}`;
type MBTI1 = Extract<MBTI, "ISTP">;
type MBTI2 = Exclude<MBTI, "ISTP">;

// Record - 오브젝트 타입 생성, 및 변경
type Test0 = Record<"name" | "nickname", string>;
type Test01 = Record<"age" | "height", number>;
type Test02 = Partial<Record<MBTI, Test03[]>>;
type Test03 = { name: string; age: number };
type Test04 = Record<"name", string> | Record<"age", number>;

const Classmates: Test02 = {
  ISTP: [{ name: "Kim", age: 25 }],
  ENTJ: [{ name: "Danial", age: 28 }],
  ESFP: [{ name: "Linda", age: 28 }],
};

const PersonA: Test04 = {
  name: "Danial",
  age: 28,
};
