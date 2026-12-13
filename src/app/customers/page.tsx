import prisma from "@/lib/prisma"

import { NewButton } from "@/components/NewButton/NewButton"
import { PageHeader } from "@/components/PageHeader/PageHeader"
import { CustomerList } from "@/containers/CustomerList/CustomerList"

export const dynamic = "force-dynamic"

const Customers = async () => {
  const customers = await prisma.customer.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
  })

  return (
    <main className="flex flex-col gap-6 p-6 lg:p-10">
      <PageHeader
        eyebrow={`${customers.length} cadastrados`}
        title="Clientes"
        actions={<NewButton href="/customer/new" label="Novo cliente" />}
      />
      <CustomerList customers={customers} />
    </main>
  )
}

export default Customers
