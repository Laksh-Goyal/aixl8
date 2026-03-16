import { type VariantProps, cva } from "class-variance-authority";

export { default as Button } from "./Button.vue";

export const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors transition-transform duration-100 focus-visible:outline-none focus-visible:ring-none focus-visible:ring-ring focus-visible:ring-offset-0 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] sm:active:scale-95",
  {
    variants: {
      variant: {
        default:
          "bg-[#2A64F6] text-primary-foreground  duration-200 text-[16px] font-medium rounded-[14px]",
        gray: "bg-[#F0F2F6] text-[#313746] hover:bg-[#E9EBF0] duration-200 text-[16px] font-medium rounded-[14px]",
        border: "border-[#E5E7EE] border text-[#6A727D]",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background  hover:text-accent-foreground rounded-[14px]",
        white: "bg-background  hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        input: "bg-[#F3F6FA] text-[#68727E] hover:bg-[#EDF0F6]",
        ghost: "hover:bg-accent hover:text-accent-foreground ",
        ghostRounded:
          "hover:bg-accent hover:text-accent-foreground rounded-[14px]",
        link: "text-primary underline-offset-4 hover:underline",
        gosuslugi:
          "bg-[#F4F7FF] text-[#68727E] hover:bg-[#F0F3FB] duration-200 text-[16px] font-medium rounded-[14px]",
        changeDoc:
          " flex items-center font-medium text-muted-foreground bg-[#F3F6FA] px-4 py-4 rounded-[14px]",
        field:
          "border-[#E5E7EE] border text-[#6A727D] rounded-[14px] active:scale-100 sm:active:scale-100",
      },
      size: {
        default: "h-10 px-4 py-[31px] text-sm lg:text-base",
        xs: "rounded-[11px] font-semibold px-4 py-3 text-[13px]",
        sm: "rounded-[11px] text-[15px] font-medium px-5 py-3.5 leading-full",
        lg: " rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;
