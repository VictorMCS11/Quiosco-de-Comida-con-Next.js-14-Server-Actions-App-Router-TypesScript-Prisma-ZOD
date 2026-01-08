// prisma/seed.ts
import { categories } from "./data/categories"
import { products } from "./data/products"
import { prisma } from "../src/lib/prisma"

async function main() {
  try {
    await prisma.category.createMany({ data: categories })
    await prisma.product.createMany({ data: products })
    console.log("Seed ejecutado correctamente")
  } catch (error) {
    console.error("Error en seed:", error)
  } finally {
    await prisma.$disconnect()
  }
}

main().catch(() => process.exit(1))
