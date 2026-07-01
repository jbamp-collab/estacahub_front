export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="px-4 pb-6 sm:px-6 xl:px-10">
      <div className="mx-auto flex max-w-[1700px] flex-col gap-3 border-t border-slate-200/80 pt-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© {currentYear} EstacaHub — Engenharia geotécnica orientada por dados.</p>
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Plataforma operacional
          </span>
          <span>v0.1.0</span>
        </div>
      </div>
    </footer>
  );
}
