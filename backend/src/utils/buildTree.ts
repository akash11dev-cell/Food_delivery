import { includes } from "zod";
import { prisma } from "../lib/prisma";


type CategoryNode = {
    id: number,
    name: string;
    parentId?: number | null;
    children?: CategoryNode[]
}
export const buildTree = (flatData: CategoryNode[]) => {
    const map = new Map<number, CategoryNode>()
    const roots: CategoryNode[] = []
    flatData.forEach(item => {
        map.set(item.id, { ...item, children: [] })
    })
    flatData.forEach(item => {
        const node = map.get(item.id)!
        if (item.parentId === null) {
            roots.push(node)
        }
        const parent = map.get(item.parentId!)
        if (parent) {
            parent.children?.push(node)
        }
    })
    return roots
}