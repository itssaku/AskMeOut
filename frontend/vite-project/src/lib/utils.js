import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}


/*
WHAT IT DO ?

✅ What utils.js is doing for you:
It gives you a helper function called cn() that:

✅ Cleans up messy class names

✅ Handles conditional classes easily

✅ Fixes conflicts between Tailwind classes automatically

📦 Why it's useful:
When you're writing Tailwind + React, class names can get long and messy.
This function helps keep your code clean, smart, and conflict-free.


Example ::
👇 Without cn() – looks messy:

<div
  className={
    current === "chat"
      ? "bg-blue-500 text-white px-4 py-2 rounded"
      : "bg-white text-black px-4 py-2 rounded"
  }
/>

You’re repeating px-4 py-2 rounded, and it’s hard to read.

✅ With cn() – clean and readable:

import { cn } from "../lib/utils";

<div
  className={cn(
    "px-4 py-2 rounded",
    current === "chat" ? "bg-blue-500 text-white" : "bg-white text-black"
  )}
/>

🔧 What it’s doing:
✅ clsx(...) handles conditional logic cleanly.

✅ twMerge(...) removes conflicting Tailwind classes (like p-2 vs p-4).

✅ You just write readable code.


//HOW  CONFLICTINNG IS handled ??

Tailwind utility classes often override each other:

"p-2 p-4"  // ⚠️ conflict! Both set padding, but which one wins?

Normally, the last one wins, but that creates clutter and bugs.


🧠 Enter twMerge(...):
This smart function from the tailwind-merge library detects conflicting classes and keeps only the most specific/latest one.

EX:

import { cn } from "../lib/utils";
cn("p-2", "p-4", "bg-white", "bg-blue-500")


👀 Behind the scenes:

clsx(...) first joins → "p-2 p-4 bg-white bg-blue-500"

twMerge(...) sees the conflicts:

p-2 vs p-4 → keeps p-4

bg-white vs bg-blue-500 → keeps bg-blue-500





*/