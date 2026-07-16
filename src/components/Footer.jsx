export default function Footer() {
  return (
    <footer className="px-4 pb-5 sm:px-6 xl:px-8">
      <div className="mx-auto flex max-w-[1700px] flex-col gap-2 border-t border-[#dce7eb] pt-4 text-[11px] text-[#8298a3] sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} EstacaHub — Engenharia geotécnica orientada por dados.</p>
        <span className="inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#3bb58c]" />
          Plataforma operacional
        </span>
      </div>
    </footer>
  );
}
