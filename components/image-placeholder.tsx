import { ImageIcon } from "lucide-react"

/**
 * Visible stand-in for a real photo or screenshot the owner still has to supply.
 * Search the codebase for <ImagePlaceholder to find every one.
 */
export function ImagePlaceholder({
  what,
  size,
  ratio = "16/10",
  className = "",
}: {
  what: string
  size: string
  ratio?: string
  className?: string
}) {
  return (
    <div
      role="img"
      aria-label={`Image placeholder: ${what}`}
      data-placeholder
      style={{ aspectRatio: ratio }}
      className={`flex w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-input bg-muted p-6 text-center ${className}`}
    >
      <ImageIcon size={22} aria-hidden className="text-muted-foreground" />
      <span className="text-body-sm font-semibold">Image to supply: {what}</span>
      <span className="text-body-sm text-muted-foreground">{size}</span>
    </div>
  )
}
