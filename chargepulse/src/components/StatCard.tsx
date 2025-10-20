export default function StatCard({label, value}:{label:string; value:string}){
  return (
    <div className="card p-4 sm:p-5">
      <div className="kpi-title">{label}</div>
      <div className="kpi-value mt-2">{value}</div>
    </div>
  );
}
