export type TextProps = {
  text: string;
  fontSize: "60px" | "48px" | "40px" | "28px" | "18px";
};
// export type TextSubtitleProps = {
//   text: string;
//   fontSize: "28px" | "18px";
// };

const Text = ({ text, fontSize }: TextProps) => {
  return <div style={{ fontWeight: "bold", fontSize }}>{text}</div>;
};

export default Text;
