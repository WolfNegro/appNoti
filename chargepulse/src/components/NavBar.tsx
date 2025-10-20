import PushBell from "@/components/PushBell";
export default function NavBar(){
  return (
    <div className="sticky top-0 z-20 backdrop-blur supports-[backdrop-filter]:bg-[var(--bg)]/70">
      <div className="container-max py-3 flex items-center justify-between">
        <div>
          <div className="h1 leading-none">ChargePulse</div>
          <div className="text-xs text-[var(--muted)] -mt-0.5">Cyber Blue · Tech y precisión</div>
        </div>
        <div className="flex items-center gap-2">
          <a className="btn" href="/manifest.json">PWA</a>
          <PushBell />
        </div>
      </div>
      <div className="divider"></div>
    </div>
  );
}
