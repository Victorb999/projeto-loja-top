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

const productSchema = z.object({
  name: z.string().min(1, { message: "Nome obrigatório" }),
  price: z.string().regex(/^\d+(\.\d{1,2})?$/, { message: "Preço inválido" }),
  priceSpend: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/, { message: "Preço de custo inválido" }),
  codeBar: z.string(),
  description: z.string(),
})

type Product = z.infer<typeof productSchema>

export default function ProductsPage(props: PageProps) {
  const params = use(props.params)
  const form = useForm<Product>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      price: "",
      priceSpend: "",
      codeBar: "",
      description: "",
    },
  })
  const { toast } = useToast()
  const router = useRouter()

  const [loading, setLoading] = useState(true)

  const getProduct = useCallback(async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/product/${params.id}`)
      const product = await response.json()
      form.reset(product)
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao carregar o produto",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }, [form, params.id, toast])

  useEffect(() => {
    if (params.id !== "new") {
      getProduct()
    } else {
      setLoading(false)
    }
  }, [getProduct, params.id])

  const handleSubmitForm = async (data: Product) => {
    try {
      await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      // Redirecionar para a lista de produtos após o cadastro
      router.push("/products")
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao cadastrar o produto",
        variant: "destructive",
      })
      // Lógica para lidar com o erro (exibir mensagem ao usuário, por exemplo)
    }
  }

  const handleEditProduct = async (data: Product) => {
    try {
      const response = await fetch(`/api/product/${params.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })
      const product = await response.json()
      toast({
        title: "Sucesso",
        description: "Produto editado com sucesso",
      })
      form.reset(product)
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao editar o produto",
        variant: "destructive",
      })
    }
  }

  const fields: { name: keyof Product; label: string; span?: string }[] = [
    { name: "name", label: "Nome", span: "sm:col-span-2" },
    { name: "price", label: "Preço" },
    { name: "priceSpend", label: "Preço de custo" },
    { name: "codeBar", label: "Código de barras", span: "sm:col-span-2" },
    { name: "description", label: "Descrição", span: "sm:col-span-2" },
  ]

  if (loading) {
    return <LoadingSkeleton />
  }

  return (
    <FormShell
      eyebrow={params.id === "new" ? "Cadastro" : `Produto nº ${params.id}`}
      title={params.id === "new" ? "Novo produto" : "Editar produto"}
      backHref="/products"
      submitLabel={params.id === "new" ? "Cadastrar" : "Salvar alterações"}
    >
      <Form {...form}>
        <form
          onSubmit={
            params.id === "new"
              ? form.handleSubmit(handleSubmitForm)
              : form.handleSubmit(handleEditProduct)
          }
          id={FORM_ID}
          className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-5"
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
                    <Input placeholder={label} {...field} />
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
