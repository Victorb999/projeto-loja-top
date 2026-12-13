import { PageHeader } from "@/components/PageHeader/PageHeader"
import { ReportSales } from "@/containers/ReportSales/ReportSales"

const Reports = () => (
  <main className="flex flex-col gap-6 p-6 lg:p-10">
    <PageHeader
      eyebrow="Vendas finalizadas"
      title="Relatórios"
      description="Quanto entrou no caixa, por forma de pagamento."
    />
    <ReportSales />
  </main>
)

export default Reports
