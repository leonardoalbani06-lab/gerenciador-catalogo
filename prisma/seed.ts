import { PrismaClient } from "@prisma/client";
import { readFileSync } from "node:fs";
import path from "node:path";

const prisma = new PrismaClient();

// Cópia local do catálogo real do projeto principal (importada uma vez,
// só leitura) — precisa estar dentro deste repositório pra funcionar
// também em produção, não só na máquina de desenvolvimento.
const CAMINHO_PRODUTOS_ORIGEM = path.join(
  process.cwd(),
  "prisma/seed-data/produtos.json"
);

type ProdutoOrigem = {
  codigo: string;
  descricao: string;
  categoria: string;
};

async function main() {
  const produtos: ProdutoOrigem[] = JSON.parse(
    readFileSync(CAMINHO_PRODUTOS_ORIGEM, "utf-8")
  );

  console.log(`Importando ${produtos.length} produtos de ${CAMINHO_PRODUTOS_ORIGEM}...`);

  const nomesCategorias = Array.from(new Set(produtos.map((p) => p.categoria))).sort();
  for (const nome of nomesCategorias) {
    await prisma.categoria.upsert({
      where: { nome },
      update: {},
      create: { nome },
    });
  }
  console.log(`${nomesCategorias.length} categorias criadas.`);

  for (const p of produtos) {
    await prisma.produto.upsert({
      where: { codigo: p.codigo },
      update: {
        descricao: p.descricao,
      },
      create: {
        codigo: p.codigo,
        descricao: p.descricao,
        categorias: { connect: { nome: p.categoria } },
      },
    });
  }

  console.log("Catálogo importado com sucesso.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
