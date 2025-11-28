// union => | (or)
const a2: string | number = "1";
const a3: number | boolean = !1;
// const lunchbox: { main: string; subs: string[]; dessert: null | string }[] = [];

// intersection => & (and)
// const a4: string & number => never
const a5: { name: string } & { age: number } & { isMale: boolean } = {
  name: "김철수",
  age: 25,
  isMale: true,
};
