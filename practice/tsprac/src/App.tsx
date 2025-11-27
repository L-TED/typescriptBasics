import Button, { type ButtonProps } from "./Button";
import Text, { type TextProps } from "./Text";

function App() {
  const buttons: ButtonProps[] = [
    { text: "ㅎㅇ", color: "grey", backgroundColor: "#FF9093" },
    { text: "ㅎㅇ", color: "black", backgroundColor: "#BBBABA" },
    { text: "ㅎㅇ", color: "black", backgroundColor: "#1AD4C5" },
  ];
  const texts: TextProps[] = [
    { text: "Heading1", fontSize: "60px" },
    { text: "Heading2", fontSize: "48px" },
    { text: "Heading3", fontSize: "40px" },
    { text: "Subtitle1", fontSize: "28px" },
    { text: "Subtitle2", fontSize: "18px" },
  ];

  return (
    <>
      {buttons.map((v) => (
        <Button {...v} />
      ))}
      {texts.map((v) => (
        <Text {...v} />
      ))}
    </>
  );
}

export default App;
