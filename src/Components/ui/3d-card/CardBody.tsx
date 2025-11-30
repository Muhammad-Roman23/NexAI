import { cn } from "../../../lib/utils";

export const CardBody = ({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 transition-all duration-500 hover:border-white/30 hover:shadow-2xl hover:shadow-purple-500/20",
        className
      )}
      style={{ transform: "translateZ(50px)" }}
    >
      {children}
    </div>
  );
};