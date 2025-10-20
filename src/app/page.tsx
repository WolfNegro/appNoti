import ChargeChart from "@/components/ChargeChart";
import "./globals.css";

export default function Page() {
  return (
    <main className="container-max py-8 space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-semibold">ChargePulse</h1>
          <p className="text-sm opacity-80">Cyber Blue · Tech y precisión</p>
        </div>
        <a href="/manifest.json" className="btn-primary">Instalar / PWA</a>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card p-5">
          <div className="badge">Total del mes</div>
          <div className="mt-3 text-3xl font-semibold">bash.00</div>
        </div>
        <div className="card p-5">
          <div className="badge">Cobro más alto</div>
          <div className="mt-3 text-3xl font-semibold">bash.00</div>
        </div>
        <div className="card p-5">
          <div className="badge">Último cobro</div>
          <div className="mt-3 text-3xl font-semibold">—</div>
        </div>
      </section>

      <section className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-display font-semibold">Historial de cobros</h2>
          <div className="text-sm opacity-75">Demo data</div>
        </div>
        <ChargeChart />
      </section>
    </main>
  );
}
