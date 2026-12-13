import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

export async function DELETE(req: Request, { params }: any) {
  const saleId = parseInt((await params).id)
  try {
    // Items point at the sale, so they go first, in the same transaction.
    const [, sale] = await prisma.$transaction([
      prisma.item.deleteMany({ where: { saleId } }),
      prisma.sale.delete({ where: { id: saleId } }),
    ])
    return NextResponse.json(sale)
  } catch (error) {
    console.error("Erro ao deletar venda:", error)
    return NextResponse.json(
      { error: "Erro ao deletar venda" },
      { status: 500 }
    )
  }
}

export async function GET(req: Request, { params }: any) {
  const { id } = await params
  try {
    const sale = await prisma.sale.findUnique({
      where: {
        id: parseInt(id),
      },
    })
    return NextResponse.json(sale)
  } catch (error) {
    console.error("Erro ao buscar venda:", error)
    return NextResponse.json({ error: "Erro ao buscar venda" }, { status: 500 })
  }
}

export async function PUT(req: Request, { params }: any) {
  const body = await req.json()
  const { id } = await params
  try {
    const sale = await prisma.sale.update({
      where: {
        id: parseInt(id),
      },
      data: body,
    })
    return NextResponse.json(sale)
  } catch (error) {
    console.error("Erro ao atualizar venda:", error)
    return NextResponse.json(
      { error: "Erro ao atualizar venda" },
      { status: 500 }
    )
  }
}

export async function POST(req: Request, { params }: any) {
  const body = await req.json()
  const { id } = await params

  const saleObj = {
    customerId: body.customerId,
    numberItems: body.numberItems,
    paymentMethod: body.paymentMethod,
    totalPrice: body.totalPrice,
    finalDate: body.finalDate,
  }

  const saleId = parseInt(id)

  try {
    // Replace the sale's items in one transaction, so saving twice never duplicates them.
    const [newSale] = await prisma.$transaction([
      prisma.sale.update({
        where: { id: saleId },
        data: saleObj,
      }),
      prisma.item.deleteMany({ where: { saleId } }),
      prisma.item.createMany({
        data: body.items.map((item: any) => ({
          unitaryPrice: item.unitaryPrice,
          productId: item.productId,
          saleId,
          quantity: item.quantity,
          totalPrice: item.totalPrice,
        })),
      }),
    ])

    return NextResponse.json({
      message: "Registro inserido com sucesso",
      newSale,
    })
  } catch (error) {
    console.error("Erro ao inserir registro:", error)
    return NextResponse.json(
      { error: "Erro ao inserir registro" },
      { status: 500 }
    )
  }
}
