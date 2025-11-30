export const CardItem = ({
  children,
  translateZ = 0,
  className,
}: {
  children?: React.ReactNode;
  translateZ?: number;
  className?: string;
}) => {
  return (
    <div
      className={className}
      style={{
        transform: `translateZ(${translateZ}px)`,
      }}
    >
      {children}
    </div>
  );
};