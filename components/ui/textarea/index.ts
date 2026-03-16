export { default as Textarea } from "./Textarea.vue";
import { type VariantProps, cva } from "class-variance-authority";

export const inputVariants = cva(
  "ring-offset-0 file:border-0 text-[15px] file:bg-transparent  file:text-sm   file:font-medium placeholder:font-medium  placeholder:text-[15px] focus-visible:outline-none  focus-visible:ring-0 focus-visible:ring-transparent focus-visible:ring-offset-0  disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "flex text-[#313746] w-full rounded-[16px] border border border-[#E5E7EE] font-medium placeholder:font-medium placeholder:text-[#6A727D] ",
        auth: "flex  bg-[#F3F6FA] text-[#171B22] w-full rounded-[12px] border-none placeholder:text-[#68727E] focus-visible:bg-[#EEF0F7]",
      },

      size: {
        default: "px-4 pt-6 pb-2  h-16",
        xs: "py-2 rounded-[11px] placeholder:text-sm text-sm px-2 text-[#303747]",
        sm: "rounded-[11px] px-8 py-3.5",
        lg: "px-4 pt-6 pb-2 rounded-[12px] h-16",
        //   icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export type InputVariants = VariantProps<typeof inputVariants>;
