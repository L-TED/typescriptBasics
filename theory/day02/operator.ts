// mapped
type Magician = {
  name: string;
  skills: string[];
  lineage: boolean;
};

// keyof => 해당 타입 내부 key값을 모두 가져옴
type magicKey = keyof Magician;
/*
type magicKey = keyof Magician
*/

// indexed 연산자 => value 타입값을 모두 가져옴
type skill = Magician["skills"];
/*
type skill = string[]
*/

const test05: Record<magicKey, boolean> = {
  lineage: false,
  name: true,
  skills: true,
};
// typeof => 해당 변수의 타입을 가져옴
const kim = { name: "브래넌 김", age: 25, nation: "미국" };
type K = typeof kim;
/*
type K = {
    name: string;
    age: number;
    nation: string;
}
*/

type Apps = "kakao" | "line" | "telegram";
type Messenger = {
  [K in Apps]: string[];
};

const nation: Messenger = {
  kakao: ["한국"],
  line: ["한국", "일본"],
  telegram: ["미국", "유럽"],
};

type Nation = { name: string; population: number; phone: number };
type N = {
  [K in keyof Nation]: Nation[K];
};
