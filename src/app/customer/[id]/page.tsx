"use client"
import { useCallback, useEffect, useState, use } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { LoadingSkeleton } from "@/components/LoadingSkeleton/LoadingSkeleton"
import { FORM_ID, FormShell } from "@/components/FormShell/FormShell"
import { useToast } from "@/components/ui/use-toast"

interface PageProps {
  params: Promise<{ id: string }>
}

const costumerSchema = z.object({
  name: z.string().min(1, { message: "Nome obrigatório" }),
  rgie: z.string(),
  birthDate: z.coerce.date(),
  cpfcnpj: z.string(),
  phone: z.string().max(11, { message: "Telefone inválido" }),
  email: z.string(),
  cep: z.string(),
  address: z.string(),
  number: z.string(),
  complement: z.string(),
  neighborhood: z.string(),
  city: z.string(),
  state: z.string().max(2, { message: "Sigla inválida" }),
})

type Customer = z.infer<typeof costumerSchema>

// <input type="date"> only accepts "yyyy-mm-dd"; birth dates are kept as UTC dates.
const toDateInput = (value: unknown) => {
  const date = new Date(value as string)
  return value && !isNaN(date.getTime()) ? date.toISOString().slice(0, 10) : ""
}

export default function CustomersPage(props: PageProps) {
  const params = use(props.params)
  const form = useForm<Customer>({
    resolver: zodResolver(costumerSchema),
    defaultValues: {
      name: "",
      rgie: "",
      birthDate: new Date(),
      cpfcnpj: "",
      phone: "",
      email: "",
      cep: "",
      address: "",
      number: "",
      complement: "",
      neighborhood: "",
      city: "",
      state: "",
    },
  })
  const { toast } = useToast()
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  const getCustomer = useCallback(async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/customer/${params.id}`)
      const customer = await response.json()
      form.reset(customer)
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao buscar o cliente",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }, [form, params.id, toast])

  useEffect(() => {
    if (params.id !== "new") {
      getCustomer()
    } else {
      setLoading(false)
    }
  }, [getCustomer, params.id])

  const handleSubmitForm = async (data: Customer) => {
    try {
      await fetch("/api/customers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      // Redirecionar para a lista de clientes após o cadastro
      router.push("/customers")
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao cadastrar o cliente",
        variant: "destructive",
      })
      // Lógica para lidar com o erro (exibir mensagem ao usuário, por exemplo)
    }
  }

  const handleEditClient = async (data: Customer) => {
    try {
      const response = await fetch(`/api/customer/${params.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })
      const customer = await response.json()
      toast({
        title: "Sucesso",
        description: "Cliente editado com sucesso",
      })
      form.reset(customer)
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao editar o cliente",
        variant: "destructive",
      })
    }
  }

  // span = columns on wide screens (grid of 4).
  const fields: { name: keyof Customer; label: string; span?: string }[] = [
    { name: "name", label: "Nome", span: "lg:col-span-2" },
    { name: "cpfcnpj", label: "CPF/CNPJ" },
    { name: "rgie", label: "RG/IE" },
    { name: "birthDate", label: "Data de nascimento" },
    { name: "phone", label: "Telefone" },
    { name: "email", label: "E-mail", span: "lg:col-span-2" },
    { name: "cep", label: "CEP" },
    { name: "address", label: "Endereço", span: "lg:col-span-2" },
    { name: "number", label: "Número" },
    { name: "complement", label: "Complemento" },
    { name: "neighborhood", label: "Bairro" },
    { name: "city", label: "Cidade" },
    { name: "state", label: "Estado" },
  ]

  if (loading) {
    return <LoadingSkeleton />
  }

  return (
    <FormShell
      eyebrow={params.id === "new" ? "Cadastro" : `Cliente nº ${params.id}`}
      title={params.id === "new" ? "Novo cliente" : "Editar cliente"}
      backHref="/customers"
      submitLabel={params.id === "new" ? "Cadastrar" : "Salvar alterações"}
    >
      <Form {...form}>
        <form
          onSubmit={
            params.id === "new"
              ? form.handleSubmit(handleSubmitForm)
              : form.handleSubmit(handleEditClient)
          }
          id={FORM_ID}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-5"
        >
          {fields.map(({ name, label, span }) => (
            <FormField
              control={form.control}
              key={name}
              name={name}
              render={({ field }) => (
                <FormItem className={span}>
                  <FormLabel>{label}</FormLabel>
                  <FormControl>
                    <Input
                      placeholder={label}
                      {...field}
                      type={name === "birthDate" ? "date" : "text"}
                      value={
                        name === "birthDate"
                          ? toDateInput(field.value)
                          : ((field.value as string) ?? "")
                      }
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
        </form>
      </Form>
    </FormShell>
  )
}
