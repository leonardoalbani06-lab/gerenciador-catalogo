import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const [produtos, categorias, marcas] = await Promise.all([
    db.produto.findMany({
      include: { categorias: true, marcas: true },
      orderBy: { codigo: "asc" },
    }),
    db.categoria.findMany({ orderBy: { nome: "asc" } }),
    db.marca.findMany({ orderBy: { nome: "asc" } }),
  ]);

  const payload = {
    categorias: categorias.map((c) => c.nome),
    marcas: marcas.map((m) => m.nome),
    produtos: produtos.map((p) => ({
      codigo: p.codigo,
      unidade: p.unidade,
      categorias: p.categorias.map((c) => c.nome),
      marcas: p.marcas.map((m) => m.nome),
    })),
  };

  return new NextResponse(JSON.stringify(payload, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": 'attachment; filename="catalogo-exportado.json"',
    },
  });
}
