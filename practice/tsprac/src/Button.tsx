export type ButtonProps = {
  text: string;
  color: "grey" | "black";
  backgroundColor: "#1AD4C5" | "#BBBABA" | "#FF9093";
};

const Button = (props: ButtonProps) => {
  return (
    <>
      <button
        style={{
          ...props,
        }}
      >
        {props.text}
      </button>
    </>
  );
};

export default Button;
