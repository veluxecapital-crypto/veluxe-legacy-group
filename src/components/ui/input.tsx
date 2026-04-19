import * as React from "react";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`h-12 w-full rounded-2xl border border-white/10 bg-black/20 px-4 text-white placeholder:text-white/40 outline-none transition focus:border-yellow-200/40 ${props.className ?? ""}`}
    />
  );
}