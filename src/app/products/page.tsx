import prisma from "@/lib/prisma"

import { NewButton } from "@/components/NewButton/NewButton"
import { PageHeader } from "@/components/PageHeader/PageHeader"
import { ProductList } from "@/containers/ProductList/ProductList"

export const dynamic = "force-dynamic"

const Products = async () => {
  const products = await prisma.product.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
  })

  const serializedProducts = products.map((product) => ({
    ...product,
    price: product.price.toString(),
    priceSpend: product.priceSpend.toString(),
  }))

  return (
    <main className="flex flex-col gap-6 p-6 lg:p-10">
      <PageHeader
        eyebrow={`${products.length} no catálogo`}
        title="Produtos"
        actions={<NewButton href="/product/new" label="Novo produto" />}
      />
      <ProductList products={serializedProducts} />
    </main>
  )
}

export default Products
