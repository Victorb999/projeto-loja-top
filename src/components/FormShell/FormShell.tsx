"use client"
import { ArrowLeftIcon } from "@radix-ui/react-icons"

import { PageHeader } from "@/components/PageHeader/PageHeader"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { useHotkey } from "@/hooks/useHotkey"

export const FORM_ID = "entity-form"

interface Props {
  eyebrow: string
  title: string
  backHref: string
  submitLabel: string
  children: React.ReactNode
}

// Page frame for create/edit forms: Enter saves (native submit), Esc goes back.
export const FormShell = ({
  eyebrow,
  title,
  backHref,
  submitLabel,
  children,
}: Props) => {
  // Full load so the list shows what was just saved.
  const back = () => window.location.assign(backHref)
  useHotkey("Escape", back, { inInputs: true })

  return (
    <main className="flex flex-col gap-6 p-6 lg:p-10">
      <PageHeader eyebrow={eyebrow} title={title} />
      <div className="rounded-2xl border bg-card p-6 lg:p-8">{children}</div>
      <div className="flex flex-wrap items-center justify-end gap-3">
        <Button type="button" variant="ghost" onClick={back}>
          <ArrowLeftIcon />
          Voltar
          <Kbd>Esc</Kbd>
        </Button>
        <Button type="submit" form={FORM_ID} size="lg">
          {submitLabel}
          <Kbd className="border-white/30 bg-white/10 text-white">Enter</Kbd>
        </Button>
      </div>
    </main>
  )
}
