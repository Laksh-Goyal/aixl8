import { cva, type VariantProps } from "class-variance-authority";

export { default as Badge } from "./Badge.vue";

export const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 sm:pr-2 xl:pr-4 sm:pl-2 xl:pl-2 xl:pt-1 xl:pb-1.5 pb-1.5 pt-1  sm:pt-1 sm:pb-1 sm:before:mr-1 xl:before:mr-2 before:mr-1 before:ml-0.5 before:w-1.5 before:h-1.5 before:rounded-full",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
        docPrepared:
          "text-xs before:bg-[#007BFF] before:relative lg:before:top-[0.5px]  before:content-['']   before:inline-block bg-[#AFD6FF] text-[#007BFF] border-0 font-medium order-0  ",
        docSigned:
          "text-xs before:bg-[#14BA6D] before:relative lg:before:top-[0.5px]  before:content-['']   before:inline-block bg-[#14ba6d20] text-[#037847] border-0 font-medium order-0  ",
        docSent:
          "text-xs before:bg-[#A97403] before:relative lg:before:top-[0.5px] before:content-['']   before:inline-block bg-[#F4B00330] text-[#A97403] border-0 font-medium order-0  ",
        docRejected:
          "text-xs before:bg-[#B1090C] before:relative lg:before:top-[0.5px]  before:content-['']   before:inline-block bg-[#B1090C20] text-[#B1090C] border-0 font-medium order-0  ",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export type BadgeVariants = VariantProps<typeof badgeVariants>;
