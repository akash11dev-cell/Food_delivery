import express from 'express'
import { findUserById } from '../controller/user'
import { createCategory, getCategories } from '../controller/Tree'
import { validateSchema } from '../middlewares/validate'
import { categorySchema } from '../schema_validation_zod/category'
const router = express.Router()
router.get('/categories', getCategories)
router.get('/:id', findUserById)
router.post('/category', validateSchema(categorySchema), createCategory)
export default router