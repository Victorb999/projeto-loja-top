import Image from "next/image"
import { HomeShortcuts } from "@/components/HomeShortcuts/HomeShortcuts"

export default function Home() {
  return (
    <div className="flex flex-col items-center gap-10 p-12">
      <Image src="/logo.svg" alt="logo" width={300} height={100} priority />
      <h1 className="text-4xl font-bold">Bem-vindo à Página Inicial</h1>
      <HomeShortcuts />
    </div>
  )
}
