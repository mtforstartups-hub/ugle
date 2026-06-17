import { ShieldCheck } from "lucide-react";

export default function Privacy() {
  return (
    <section className="w-full max-w-7xl mx-auto mb-20 px-6 md:px-12 mt-12">
      <div className="relative overflow-hidden rounded-3xl bg-ugle-slate text-white p-8 md:p-10 shadow-2xl border border-[#4a4a4a]">
        {/* Decorative background glows */}

        <div className="relative z-10 flex flex-col md:flex-row gap-12 items-start">
          <div className="shrink-0">
            <div className="w-20 h-20 bg-[#2a2a2a] rounded-2xl flex items-center justify-center shadow-inner border border-[#3a3a3a]">
              <ShieldCheck className="w-10 h-10 text-ugle-green" />
            </div>
          </div>

          <div className="flex flex-col">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
              Ugle does not have access to your files.{" "}
              <span className="text-ugle-green">Ever.</span>
            </h2>
            <div className="text-lg md:text-xl text-white/80 leading-relaxed font-medium">
              <p>Indexing runs entirely on your device.</p>
              <p>
                No servers receive your recordings. No accounts store your
                transcripts.
              </p>
              <p>
                No telemetry collects what you search for. Your archive is
                yours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
