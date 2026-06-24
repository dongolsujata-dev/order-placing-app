type ImageProps = {
  src: string;
  alt: string;
  isRounded?: boolean;
  width?: number | string;
  height?: number | string;
  loading?: "lazy" | "eager";
  onError?: (e: React.SyntheticEvent<HTMLImageElement>) => void;
  onClick?: () => void;
};

const Image = ({
  src,
  alt,
  width,
  height,
  loading = "lazy",
  onError,
  isRounded = false,
  onClick,
}: ImageProps) => {
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      loading={loading}
      onError={onError}
      className={`object-cover cursor-${onClick ? "pointer" : "default"} ${isRounded ? "rounded-full" : ""}`}
      style={{ height: height }}
    />
  );
};

export default Image;
