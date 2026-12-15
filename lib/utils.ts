import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// Teach tailwind-merge that our type-scale utilities are font sizes, not colours,
// so `text-body` never cancels a `text-*` colour class passed alongside it.
const twMerge = extendTailwindMerge({
  extend: { classGroups: { 'font-size': [{ text: ['body', 'body-sm', 'body-lg'] }] } },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
