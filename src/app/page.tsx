import { db } from "@/lib/db";
import { CatalogoManager } from "./CatalogoManager";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [produtos, categorias, marcas] = await Promise.all([
    db.produto.findMany({
      include: { categorias: true, marcas: true },
      orderBy: { codigo: "asc" },
    }),
    db.categoria.findMany({ orderBy: { nome: "asc" } }),
    db.marca.findMany({ orderBy: { nome: "asc" } }),
  ]);

  return (
    <main className="mx-auto max-w-6xl p-8">
      <h1 className="mb-1 text-2xl font-semibold">Gerenciador de Catálogo</h1>
      <p className="mb-6 text-sm text-gray-500">
        {produtos.length} produtos — organize categoria, marca e unidade antes de exportar.
      </p>
      <CatalogoManager produtos={produtos} categorias={categorias} marcas={marcas} />
    </main>
  );
}
