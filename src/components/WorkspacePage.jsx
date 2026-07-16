export default function WorkspacePage({ eyebrow, title, description, icon }) {
  return (
    <div>
      <section className="mb-6">
        <div className="mb-3 flex items-center gap-2">
          <span className="h-px w-7 bg-[#16a3c4]" />
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#18718a]">
            {eyebrow}
          </p>
        </div>

        <h1 className="text-3xl font-black tracking-[-0.04em] text-[#173a4b] sm:text-4xl">
          {title}
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-[#647d89] sm:text-base">
          {description}
        </p>
      </section>

      <section className="flex min-h-[28rem] items-center justify-center rounded-[1.5rem] border border-dashed border-[#bfd2da] bg-white/75 p-8 text-center shadow-[0_18px_45px_-38px_rgba(31,91,115,.35)]">
        <div className="max-w-md">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-[#c5e3ea] bg-[#eaf6f8] text-[#24748d]">
            {icon}
          </span>
          <h2 className="mt-5 text-lg font-extrabold text-[#284e5f]">
            Módulo preparado
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#778e99]">
            O layout desta área já está organizado. Os formulários, tabelas e ferramentas serão adicionados nas próximas etapas.
          </p>
        </div>
      </section>
    </div>
  );
}
