export {};
type ABC = string | string[];
const a6: ABC = "메가 커피";

type Grade = 1 | 2 | 3 | 4 | 5;
type Major = "경영학" | "경제학" | "컴퓨터 공학" | "건축학" | "의학";

type Student = {
  name: string;
  grade: Grade;
  major: Major;
};
const Kim: Student = {
  name: "김철수",
  grade: 3,
  major: "의학",
};

type Human = { name: string; age: number };
type Work = { position: string; wage: number };
type Study = { subject: string; proficiency: number };

const KimCheolsoo: Human & Work & Study = {
  name: "김철수",
  age: 22,
  position: "대학생",
  wage: 0,
  subject: "의학",
  proficiency: 5,
};
