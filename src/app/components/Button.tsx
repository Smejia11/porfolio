import { Button } from "@material-tailwind/react";
export function ButtonGradient({
  children,
  ...props
}: {
  children?: React.ReactNode;
}) {
  return (
    <Button
      variant="gradient"
      className="flex items-center gap-3 dark:bg-none dark:bg-cyan-400 dark:text-[#0a0d14] dark:shadow-none"
      {...props}
    >
      {children}
    </Button>
  );
}
