"use server";

import { db } from "@/lib/db";

export async function alternarCategoriaProduto(
  produtoCodigo: string,
  categoriaId: string,
  marcado: boolean
) {
  await db.produto.update({
    where: { codigo: produtoCodigo },
    data: {
      categorias: marcado
        ? { connect: { id: categoriaId } }
        : { disconnect: { id: categoriaId } },
    },
  });
}

export async function alternarMarcaProduto(
  produtoCodigo: string,
  marcaId: string,
  marcado: boolean
) {
  await db.produto.update({
    where: { codigo: produtoCodigo },
    data: {
      marcas: marcado
        ? { connect: { id: marcaId } }
        : { disconnect: { id: marcaId } },
    },
  });
}

export async function definirUnidadeProduto(produtoCodigo: string, unidade: string) {
  await db.produto.update({
    where: { codigo: produtoCodigo },
    data: { unidade: unidade.trim() || null },
  });
}

export async function criarCategoria(nome: string) {
  const nomeLimpo = nome.trim();
  if (!nomeLimpo) return null;
  const categoria = await db.categoria.upsert({
    where: { nome: nomeLimpo },
    update: {},
    create: { nome: nomeLimpo },
  });
  return categoria;
}

export async function criarMarca(nome: string) {
  const nomeLimpo = nome.trim();
  if (!nomeLimpo) return null;
  const marca = await db.marca.upsert({
    where: { nome: nomeLimpo },
    update: {},
    create: { nome: nomeLimpo },
  });
  return marca;
}
