"use client";

type Opcao = { id: string; nome: string };

export function MultiSelect({
  opcoes,
  selecionados,
  onToggle,
}: {
  opcoes: Opcao[];
  selecionados: string[];
  onToggle: (id: string, marcado: boolean) => void;
}) {
  const selecionadosSet = new Set(selecionados);
  const opcoesSelecionadas = opcoes.filter((o) => selecionadosSet.has(o.id));

  return (
    <details className="relative inline-block">
      <summary className="flex min-h-[2rem] min-w-[9rem] cursor-pointer list-none flex-wrap items-center gap-1 rounded border border-gray-300 px-2 py-1 text-xs [&::-webkit-details-marker]:hidden">
        {opcoesSelecionadas.length === 0 ? (
          <span className="text-gray-400">Selecionar…</span>
        ) : (
          opcoesSelecionadas.map((o) => (
            <span key={o.id} className="rounded-full bg-gray-100 px-2 py-0.5">
              {o.nome}
            </span>
          ))
        )}
      </summary>
      <div className="absolute left-0 top-full z-20 mt-1 max-h-56 w-56 overflow-y-auto rounded border border-gray-300 bg-white p-2 shadow-lg">
        {opcoes.length === 0 ? (
          <p className="px-1 text-xs text-gray-400">Nenhuma opção cadastrada ainda.</p>
        ) : (
          opcoes.map((o) => (
            <label
              key={o.id}
              className="flex items-center gap-2 rounded px-1 py-1 text-sm hover:bg-gray-50"
            >
              <input
                type="checkbox"
                checked={selecionadosSet.has(o.id)}
                onChange={(e) => onToggle(o.id, e.target.checked)}
              />
              {o.nome}
            </label>
          ))
        )}
      </div>
    </details>
  );
}
