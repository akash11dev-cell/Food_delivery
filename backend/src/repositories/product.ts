// import { Prisma } from '@prisma/client';
// import { prisma } from '../../database/prisma';

// type CreateProductInput = {
//     name: string;
//     description: string;
//     category: string;
//     price: number;
//     originalPrice?: number;
//     stock: number;
//     unit?: string;
//     slug: string;
//     isOrganic?: boolean;
//     images?: { url: string; sortOrder: number }[];
// };

// type ProductFilters = {
//     category?: string;
//     search?: string;
//     page?: number;
//     limit?: number;
//     minPrice?: number;
//     maxPrice?: number;
//     isActive?: boolean;
//     isOrganic?: boolean;
//     sortBy?: 'price' | 'name' | 'createdAt';
//     sortOrder?: 'asc' | 'desc';
// };

// class ProductRepository {
//     async create(data: CreateProductInput) {
//         const { images, ...productData } = data;
//         return await prisma.product.create({
//             data: {
//                 ...productData,
//                 images: images?.length ? { create: images } : undefined,
//             },
//             include: { images: true },
//         });
//     }

//     async findById(id: string) {
//         return await prisma.product.findFirst({
//             where: { id, deletedAt: null },
//             include: { images: true },
//         });
//     }

//     async findBySlug(slug: string) {
//         return await prisma.product.findFirst({
//             where: { slug, deletedAt: null },
//             include: { images: true },
//         });
//     }

//     async findAll(filters: ProductFilters) {
//         const {
//             category, search, page = 1, limit = 10,
//             minPrice, maxPrice, isActive, isOrganic,
//             sortBy = 'createdAt', sortOrder = 'desc',
//         } = filters;

//         const where: Prisma.ProductWhereInput = {
//             deletedAt: null,
//             ...(isActive !== undefined ? { isActive } : { isActive: true }),
//             ...(category && { category }),
//             ...(isOrganic !== undefined && { isOrganic }),
//             ...(search && {
//                 OR: [
//                     { name: { contains: search, mode: 'insensitive' } },
//                     { description: { contains: search, mode: 'insensitive' } },
//                 ],
//             }),
//             ...((minPrice || maxPrice) && {
//                 price: {
//                     ...(minPrice && { gte: minPrice }),
//                     ...(maxPrice && { lte: maxPrice }),
//                 },
//             }),
//         };

//         const [products, total] = await Promise.all([
//             prisma.product.findMany({
//                 where,
//                 include: { images: true },
//                 skip: (page - 1) * limit,
//                 take: limit,
//                 orderBy: { [sortBy]: sortOrder },
//             }),
//             prisma.product.count({ where }),
//         ]);

//         return {
//             products,
//             pagination: {
//                 page,
//                 limit,
//                 total,
//                 totalPages: Math.ceil(total / limit),
//                 hasNext: page * limit < total,
//                 hasPrev: page > 1,
//             },
//         };
//     }

//     async update(id: string, data: Partial<CreateProductInput>) {
//         const { images, ...productData } = data;

//         if (images) {
//             await prisma.productImage.deleteMany({ where: { productId: id } });
//         }

//         return await prisma.product.update({
//             where: { id },
//             data: {
//                 ...productData,
//                 ...(images?.length ? { images: { create: images } } : {}),
//             },
//             include: { images: true },
//         });
//     }

//     async softDelete(id: string) {
//         return await prisma.product.update({
//             where: { id },
//             data: { deletedAt: new Date(), isActive: false },
//         });
//     }

//     async bulkSoftDelete(ids: string[]) {
//         return await prisma.product.updateMany({
//             where: { id: { in: ids } },
//             data: { deletedAt: new Date(), isActive: false },
//         });
//     }
// }

// export const productRepository = new ProductRepository();