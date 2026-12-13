"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { EyeOpenIcon } from "@radix-ui/react-icons"

import { Customer } from "@prisma/client"
import { Button } from "@/components/ui/button"

interface Props {
  customer: Customer
}

const formatDate = (value: Date | string | null, timeZone?: string) =>
  value ? new Date(value).toLocaleDateString("pt-BR", { timeZone }) : null

// Applies a mask like "###.###.###-##" when the digit count matches it.
const mask = (value: string | null, pattern: string) => {
  if (!value) return null
  const digits = value.replace(/\D/g, "")
  if (digits.length !== pattern.split("#").length - 1) return value
  let i = 0
  return pattern.replace(/#/g, () => digits[i++])
}

const formatDocument = (value: string | null) =>
  value?.replace(/\D/g, "").length === 14
    ? mask(value, "##.###.###/####-##")
    : mask(value, "###.###.###-##")

const formatPhone = (value: string | null) =>
  value?.replace(/\D/g, "").length === 11
    ? mask(value, "(##) #####-####")
    : mask(value, "(##) ####-####")

const sexLabels: Record<string, string> = { M: "Masculino", F: "Feminino" }

const Field = ({
  label,
  value,
  className = "",
}: {
  label: string
  value: string | null | undefined
  className?: string
}) => (
  <div className={className}>
    <dt className="text-xs uppercase tracking-wide text-muted-foreground">
      {label}
    </dt>
    <dd className="mt-0.5 text-sm text-foreground break-words">
      {value || "-"}
    </dd>
  </div>
)

const Section = ({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) => (
  <section className="flex flex-col gap-3">
    <h3 className="text-sm font-semibold text-purple-500">{title}</h3>
    <dl className="grid grid-cols-2 gap-x-6 gap-y-3">{children}</dl>
  </section>
)

const Badge = ({ children, tone }: { children: string; tone: string }) => (
  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${tone}`}>
    {children}
  </span>
)

export const ProfileCustomer = ({ customer }: Props) => {
  const street = [customer.address, customer.number, customer.complement]
    .filter(Boolean)
    .join(", ")
  const city = [customer.city, customer.state?.toUpperCase()]
    .filter(Boolean)
    .join(" - ")

  return (
    <Dialog>
      <DialogTrigger className="py-2" asChild>
        <Button variant="secondary" aria-label={`Ver perfil de ${customer.name}`}>
          <EyeOpenIcon />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader className="gap-2">
          <div className="flex flex-wrap items-center gap-2 pr-6">
            <DialogTitle className="text-xl">{customer.name}</DialogTitle>
            {customer.active ? (
              <Badge tone="bg-green-500/15 text-green-500">Ativo</Badge>
            ) : (
              <Badge tone="bg-muted text-muted-foreground">Inativo</Badge>
            )}
            {customer.blocked && (
              <Badge tone="bg-red-500/15 text-red-500">Bloqueado</Badge>
            )}
          </div>
          <DialogDescription>
            Cliente #{customer.id} · desde {formatDate(customer.createdAt)}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-6 border-t pt-4">
          <Section title="Dados pessoais">
            <Field label="CPF/CNPJ" value={formatDocument(customer.cpfcnpj)} />
            <Field label="RG/IE" value={customer.rgie} />
            <Field
              label="Data de nascimento"
              value={formatDate(customer.birthDate, "UTC")}
            />
            <Field
              label="Sexo"
              value={customer.sex && (sexLabels[customer.sex] ?? customer.sex)}
            />
          </Section>

          <Section title="Contato">
            <Field label="Telefone" value={formatPhone(customer.phone)} />
            <Field label="E-mail" value={customer.email} />
          </Section>

          <Section title="Endereço">
            <Field label="Logradouro" value={street} className="col-span-2" />
            <Field label="Bairro" value={customer.neighborhood} />
            <Field label="CEP" value={mask(customer.cep, "#####-###")} />
            <Field label="Cidade" value={city} className="col-span-2" />
          </Section>

          <Section title="Compras">
            <Field label="Última compra" value={formatDate(customer.lastBuy)} />
          </Section>
        </div>
      </DialogContent>
    </Dialog>
  )
}
