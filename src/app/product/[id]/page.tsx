"use client"
import { useCallback, useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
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
import { useToast } from "@/components/ui/use-toast"

interface PageProps {
  params: { id: string }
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

export default function ProductsPage({ params }: PageProps) {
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
      window.location.href = "/products"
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
    <div className="container mx-auto px-8 py-4">
      <h1 className="text-3xl font-bold mb-4">
        {params.id === "new" ? "Novo produto" : "Editar produto"}
      </h1>
      <Form {...form}>
        <form
          onSubmit={
            params.id === "new"
              ? form.handleSubmit(handleSubmitForm)
              : form.handleSubmit(handleEditProduct)
          }
          className="max-w-2xl mx-auto flex flex-col gap-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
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
          </div>

          <div className="flex justify-end gap-2">
            <Button type="submit" variant="default">
              {params.id === "new" ? "Cadastrar produto" : "Editar produto"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => (location.href = "/products")}
            >
              Voltar
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
