import prisma from "@/lib/prisma"

import { NewButton } from "@/components/NewButton/NewButton"
import { PageHeader } from "@/components/PageHeader/PageHeader"
import { SalesList } from "@/containers/SalesList/SalesList"

export const dynamic = "force-dynamic"

const Sales = async () => {
  const sales = await prisma.sale.findMany({
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      numberItems: true,
      paymentMethod: true,
      totalPrice: true,
      createdAt: true,
      finalDate: true,
      customerId: true,
      Customer: {
        select: {
          name: true,
        },
      },
    },
  })

  const serializedSales = sales.map((sale) => ({
    ...sale,
    totalPrice: sale.totalPrice.toString(),
  }))

  return (
    <main className="flex flex-col gap-6 p-6 lg:p-10">
      <PageHeader
        eyebrow={`${sales.length} registradas`}
        title="Vendas"
        actions={<NewButton href="/sale/new" label="Nova venda" />}
      />
      <SalesList sales={serializedSales} />
    </main>
  )
}

export default Sales
