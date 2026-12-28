import prisma from "@repo/db/client";

export default async function getUsername(userId: number){
    const user = await prisma.user.findFirst({
        where: {
            id: userId
        },
        select: {
            name: true
        }
    })
    return user?.name ?? 'Unknown'
}