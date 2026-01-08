import { prisma } from "@/lib/prisma"
import CategoryIcon from "../ui/CategoryIcon"
import Logo from "components/ui/Logo"

async function getCategories(){
    return await prisma.category.findMany()
}

export default async function OrderSidebar(){

    const categories = await getCategories()
    // console.log(categories)

    return(
        <aside className="md:w-72 md:sreen bg-white">
            <Logo />
            <nav className="mt-10">
                {categories.map(category =>(
                    <CategoryIcon 
                        key={category.id} 
                        category={category}
                    />
                ))}
            </nav>
        </aside>
    )
}