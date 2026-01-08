import Heading from "components/ui/Heading";
import { prisma } from "@/lib/prisma";
import ProductTable from "components/products/ProductTable";
import Link from "next/link";
import ProductSearchForm from "components/products/ProductSearchForm";

async function searchProducts(searchTerm: string){
    const products = await prisma.product.findMany({
        where: {
            name: {
                contains: searchTerm,
                mode: 'insensitive'
            }
        },
        include: {
            category: true
        }
    })
    return products
}

export default async function SearchPage({searchParams}: {searchParams: {search: string}}){
    const products = await searchProducts(searchParams.search)
    return (
        <>
            <Heading>Resultados de búsqueda</Heading>
            <div className="flex flex-col gap-5 lg:flex-row lg:justify-between">
                <Link
                    href={'/admin/products/new'}
                    className="bg-amber-400 w-full lg:w-auto text-xl px-10 py-3 text-center font-bold cursor-pointer"
                >Crear Producto</Link>
                <ProductSearchForm />
            </div>
            {products.length ? (
                <ProductTable 
                    products={products}
                />
            ):(<p className="text-lg text-black pt-10">No hay resultados</p>)}
        </>
    )
}