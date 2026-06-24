type CustomTextProps = {
  text?: string;
  className?: string;
  style?: React.CSSProperties;
};

const CustomText = ({ text, className, style }: CustomTextProps) => {
  return <div className={className} style={style}>
    {text}
  </div>;
};

export default CustomText;
