"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import {
  alternarCategoriaProduto,
  alternarMarcaProduto,
  definirUnidadeProduto,
  criarCategoria,
  criarMarca,
} from "./actions";
import { MultiSelect } from "@/components/MultiSelect";

type Opcao = { id: string; nome: string };
type Produto = {
  codigo: string;
  descricao: string;
  unidade: string | null;
  categorias: Opcao[];
  marcas: Opcao[];
};

export function CatalogoManager({
  produtos,
  categorias,
  marcas,
}: {
  produtos: Produto[];
  categorias: Opcao[];
  marcas: Opcao[];
}) {
  const router = useRouter();
  const [busca, setBusca] = useState("");
  const [filtroCategoria, setFiltroCategoria] = useState("");
  const [filtroMarca, setFiltroMarca] = useState("");
  const [novaCategoria, setNovaCategoria] = useState("");
  const [novaMarca, setNovaMarca] = useState("");
  const [, startTransition] = useTransition();

  const produtosFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return produtos.filter((p) => {
      if (
        termo &&
        !p.descricao.toLowerCase().includes(termo) &&
        !p.codigo.toLowerCase().includes(termo)
      ) {
        return false;
      }
      if (filtroCategoria && !p.categorias.some((c) => c.id === filtroCategoria)) return false;
      if (filtroMarca && !p.marcas.some((m) => m.id === filtroMarca)) return false;
      return true;
    });
  }, [produtos, busca, filtroCategoria, filtroMarca]);

  function handleToggleCategoria(codigo: string, categoriaId: string, marcado: boolean) {
    startTransition(async () => {
      await alternarCategoriaProduto(codigo, categoriaId, marcado);
      router.refresh();
    });
  }

  function handleToggleMarca(codigo: string, marcaId: string, marcado: boolean) {
    startTransition(async () => {
      await alternarMarcaProduto(codigo, marcaId, marcado);
      router.refresh();
    });
  }

  function handleUnidade(codigo: string, valor: string) {
    startTransition(async () => {
      await definirUnidadeProduto(codigo, valor);
      router.refresh();
    });
  }

  async function handleCriarCategoria() {
    if (!novaCategoria.trim()) return;
    await criarCategoria(novaCategoria);
    setNovaCategoria("");
    router.refresh();
  }

  async function handleCriarMarca() {
    if (!novaMarca.trim()) return;
    await criarMarca(novaMarca);
    setNovaMarca("");
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-gray-600">Buscar</label>
          <input
            type="text"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Descrição ou SKU"
            className="rounded border border-gray-300 px-2 py-1.5 text-sm"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-gray-600">Categoria</label>
          <select
            value={filtroCategoria}
            onChange={(e) => setFiltroCategoria(e.target.value)}
            className="rounded border border-gray-300 px-2 py-1.5 text-sm"
          >
            <option value="">Todas</option>
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nome}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-gray-600">Marca</label>
          <select
            value={filtroMarca}
            onChange={(e) => setFiltroMarca(e.target.value)}
            className="rounded border border-gray-300 px-2 py-1.5 text-sm"
          >
            <option value="">Todas</option>
            {marcas.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nome}
              </option>
            ))}
          </select>
        </div>

        <a
          href="/api/exportar"
          className="ml-auto rounded bg-gray-900 px-3 py-1.5 text-sm text-white hover:bg-gray-800"
        >
          Exportar JSON
        </a>
      </div>

      <div className="flex flex-wrap gap-4 rounded border border-gray-200 bg-gray-50 p-3">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={novaCategoria}
            onChange={(e) => setNovaCategoria(e.target.value)}
            placeholder="Nova categoria"
            className="rounded border border-gray-300 px-2 py-1 text-sm"
          />
          <button
            type="button"
            onClick={handleCriarCategoria}
            className="rounded bg-gray-700 px-2 py-1 text-xs text-white hover:bg-gray-600"
          >
            + categoria
          </button>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={novaMarca}
            onChange={(e) => setNovaMarca(e.target.value)}
            placeholder="Nova marca"
            className="rounded border border-gray-300 px-2 py-1 text-sm"
          />
          <button
            type="button"
            onClick={handleCriarMarca}
            className="rounded bg-gray-700 px-2 py-1 text-xs text-white hover:bg-gray-600"
          >
            + marca
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-left text-gray-500">
              <th className="py-2 pr-4">SKU</th>
              <th className="py-2 pr-4">Descrição</th>
              <th className="py-2 pr-4">Categorias</th>
              <th className="py-2 pr-4">Marcas</th>
              <th className="py-2 pr-4">Unidade</th>
            </tr>
          </thead>
          <tbody>
            {produtosFiltrados.map((p) => (
              <tr key={p.codigo} className="border-b border-gray-100 align-top">
                <td className="py-2 pr-4 text-gray-500">{p.codigo}</td>
                <td className="py-2 pr-4">{p.descricao}</td>
                <td className="py-2 pr-4">
                  <MultiSelect
                    opcoes={categorias}
                    selecionados={p.categorias.map((c) => c.id)}
                    onToggle={(id, marcado) => handleToggleCategoria(p.codigo, id, marcado)}
                  />
                </td>
                <td className="py-2 pr-4">
                  <MultiSelect
                    opcoes={marcas}
                    selecionados={p.marcas.map((m) => m.id)}
                    onToggle={(id, marcado) => handleToggleMarca(p.codigo, id, marcado)}
                  />
                </td>
                <td className="py-2 pr-4">
                  <input
                    type="text"
                    defaultValue={p.unidade ?? ""}
                    onBlur={(e) => handleUnidade(p.codigo, e.target.value)}
                    placeholder="ex: FD"
                    className="w-16 rounded border border-gray-300 px-2 py-1 text-sm"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {produtosFiltrados.length === 0 && (
          <p className="py-6 text-center text-sm text-gray-400">Nenhum produto encontrado.</p>
        )}
      </div>
    </div>
  );
}
