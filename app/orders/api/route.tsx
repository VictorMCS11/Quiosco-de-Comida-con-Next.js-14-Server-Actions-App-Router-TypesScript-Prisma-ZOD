import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic'

export async function GET(){
    const orders = await prisma.order.findMany({
        // take: 5,
        where: {
            status: true
        },
        orderBy: {
            orderReadyAt: 'desc'
        },
        include: {
            orderProducts: {
                include: {
                    product: true
                }
            }
        }
    })
    return Response.json(orders)
}