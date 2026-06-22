import { CheckCircle2 } from "lucide-react";

const Header = () => {
  return (
    <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
            <CheckCircle2 size={26} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              TaskFlow
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
