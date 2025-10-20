import NavBar from "@/components/NavBar";
import StatCard from "@/components/StatCard";
import dynamic from "next/dynamic";
import ChartSkeleton from "@/components/ChartSkeleton";
const ChargeChart = dynamic(() => import("@/components/ChargeChart"), { ssr:false, loading:()=> <ChartSkeleton/> });

export default function Page() {
  return (
    <>
      <NavBar />
      <main className="container-max py-5 space-y-5">
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <StatCard label="Total del mes" value="$0.00" />
          <StatCard label="Cobro más alto" value="$0.00" />
          <StatCard label="Último cobro" value="—" />
        </section>

        <section className="section">
          <div className="flex items-center justify-between mb-3">
            <h2 className="h2">Historial de cobros</h2>
            <span className="badge">Demo data</span>
          </div>
          <ChargeChart />
        </section>
      </main>
    </>
  );
}
