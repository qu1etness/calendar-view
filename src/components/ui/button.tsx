import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

interface ButtonProps extends ComponentProps<"button"> {
     variant?: 'primary' | 'danger';
     size?: 'sm' | 'md' | 'lg' | 'round';
}

const buttonVariants = {
     primary: "bg-white border border-foreground text-text",
     danger: "border border-destructive",
}

const buttonSizes = {
     sm: "px-2 py-1",
     md: "px-4 py-2",
     lg: "px-6 py-3",
     round: "w-8 h-8 rounded-full",
}


const Button = ({
     children,
     className = "",
     variant = 'primary',
     size = 'md',
     ...props
}: ButtonProps) => {

     const buttonClasses = cn(
          "cursor-pointer rounded-lg",
          buttonVariants[variant],
          buttonSizes[size],
          className
     );

     return (
          <button
               className={buttonClasses}
               {...props}
          >
               {children}
          </button>
     );
}

export default Button;