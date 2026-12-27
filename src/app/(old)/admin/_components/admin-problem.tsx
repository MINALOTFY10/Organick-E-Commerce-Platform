/** What stands in the place of an admin page that has nothing to show. The menu stays beside it. */
export function AdminProblem({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#1a3d32] rounded-2xl border border-[#2a4d42] p-8 md:p-12 max-w-2xl">
      <h1 className="text-2xl md:text-3xl font-bold text-white">{title}</h1>
      <p className="mt-3 text-slate-300">{text}</p>
      <div className="mt-8 flex flex-wrap items-center gap-6">{children}</div>
    </div>
  );
}

/** The one button of it, or the one link that looks like a button. */
export const mainAction = "bg-[#00ff7f] text-black px-6 py-3 rounded-lg hover:bg-[#00ff7f]/90 font-medium cursor-pointer disabled:opacity-60";
