import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex items-center rounded-full border px-4 py-2 text-sm font-semibold", {
  variants: {
    variant: {
      default: "border-brand-100 bg-brand-50 text-brand-700",
      positive: "border-lime-200 bg-lime-50 text-lime-700",
      neutral: "border-slate-200 bg-white text-slate-500"
    }
  },
  defaultVariants: { variant: "default" }
});

type BadgeProps = React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
