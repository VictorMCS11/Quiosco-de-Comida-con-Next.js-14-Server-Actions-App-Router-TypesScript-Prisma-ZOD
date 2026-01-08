import { Product } from "@/generated/prisma"
import { formatCurrency, getImagePath } from "@/utils"
import AddProductButton from "./AddProductButton"
import Image from "next/image"

type ProductCardProps = {
    product: Product
}

export default function ProductCard({product}: ProductCardProps){

    const imagePath = getImagePath(product.image!)

    return(
        <div className="border bg-white relative">
            <Image
                width={400}
                height={400}
                src={imagePath}
                alt={`Image platillo ${product.name}`}
            />
            <div className="p-5">
                <h3 className="text-2xl font-bold">{product.name}</h3>
                <p className="mt-5 font-black text-4xl text-amber-500">
                    {formatCurrency(product.price)}
                </p>
                <AddProductButton
                    product={product}
                />
            </div>
        </div>
    )
}