import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

export async function DELETE(req: Request, { params }: any) {
  const { id } = await params
  try {
    const customer = await prisma.customer.delete({
      where: {
        id: parseInt(id),
      },
    })
    return NextResponse.json(customer)
  } catch (error) {
    console.error("Erro ao deletar cliente:", error)
    return NextResponse.json(
      { error: "Erro ao deletar cliente" },
      { status: 500 }
    )
  }
}

export async function GET(req: Request, { params }: any) {
  const { id } = await params
  try {
    const customer = await prisma.customer.findUnique({
      where: {
        id: parseInt(id),
      },
    })
    return NextResponse.json(customer)
  } catch (error) {
    console.error("Erro ao buscar cliente:", error)
    return NextResponse.json(
      { error: "Erro ao buscar cliente" },
      { status: 500 }
    )
  }
}

export async function PUT(req: Request, { params }: any) {
  const body = await req.json()
  const { id } = await params
  try {
    const customer = await prisma.customer.update({
      where: {
        id: parseInt(id),
      },
      data: body,
    })
    return NextResponse.json(customer)
  } catch (error) {
    console.error("Erro ao atualizar cliente:", error)
    return NextResponse.json(
      { error: "Erro ao atualizar cliente" },
      { status: 500 }
    )
  }
}
