import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

export async function DELETE(req: Request, { params }: any) {
  const { id } = await params
  try {
    const item = await prisma.item.delete({
      where: {
        id: parseInt(id),
      },
    })
    return NextResponse.json(item)
  } catch (error) {
    console.error("Erro ao deletar item:", error)
    return NextResponse.json({ error: "Erro ao deletar item" }, { status: 500 })
  }
}

export async function GET(req: Request, { params }: any) {
  const { id } = await params
  try {
    const item = await prisma.item.findUnique({
      where: {
        id: parseInt(id),
      },
    })
    return NextResponse.json(item)
  } catch (error) {
    console.error("Erro ao buscar item:", error)
    return NextResponse.json({ error: "Erro ao buscar item" }, { status: 500 })
  }
}

export async function PUT(req: Request, { params }: any) {
  const body = await req.json()
  const { id } = await params
  try {
    const item = await prisma.item.update({
      where: {
        id: parseInt(id),
      },
      data: body,
    })
    return NextResponse.json(item)
  } catch (error) {
    console.error("Erro ao atualizar item:", error)
    return NextResponse.json(
      { error: "Erro ao atualizar item" },
      { status: 500 }
    )
  }
}
