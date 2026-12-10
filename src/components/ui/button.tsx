import { forwardRef, type ButtonHTMLAttributes } from "react";

/** Unstyled semantic button; callers supply the site's presentation tokens. */
export const Button = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(
  function Button({ type = "button", ...props }, ref) {
    return <button ref={ref} type={type} {...props} />;
  },
);