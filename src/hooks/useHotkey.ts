import { useEffect, useEffectEvent } from "react"

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))

/**
 * Runs `handler` when a key matches. `key` is a KeyboardEvent.key ("F10", "/")
 * or a test function. Plain keys are ignored while the user types in a field,
 * unless `inInputs` is true; F-keys and Ctrl/Alt combos always work.
 */
export const useHotkey = (
  key: string | ((event: KeyboardEvent) => boolean),
  handler: (event: KeyboardEvent) => void,
  { enabled = true, inInputs = false } = {}
) => {
  const onMatch = useEffectEvent(handler)

  useEffect(() => {
    if (!enabled) return
    const onKeyDown = (event: KeyboardEvent) => {
      const matches = typeof key === "string" ? event.key === key : key(event)
      if (!matches) return
      const special = /^F\d+$/.test(event.key) || event.ctrlKey || event.altKey
      if (!special && !inInputs && isTyping(event.target)) return
      event.preventDefault()
      onMatch(event)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [key, enabled, inInputs])
}
