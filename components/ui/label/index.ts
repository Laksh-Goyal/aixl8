export { default as Label } from "./Label.vue";
import { cva, type VariantProps } from "class-variance-authority";

export const labelVariants = cva(
  "text-[14px] font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 absolute pointer-events-none duration-200 top-[50%] translate-y-[-50%] left-0 pl-4",
  {
    variants: {
      variant: {
        default: "text-[#6A727D] font-medium",
        auth: "text-[#6A727D]",
      },
      size: {
        default: "text-[15px]",
        sm: "text-[13px]",
        lg: "text-[16px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export type LabelVariants = VariantProps<typeof labelVariants>;
