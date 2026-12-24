import express from 'express'
import { deleteData, getData, getProductById, productcCreate, updateData } from '../controller/product.js'
 import {protect,authorize} from "./../middleware/prod_auth_middleware.js"

const router = express.Router()

router.post('/add',protect, productcCreate);
router.get('/',protect, getData);
router.get('/:id',protect, getProductById);
router.put('/update/:id',protect, authorize("admin") ,updateData);
router.delete('/delete/:id',protect, authorize("admin"),deleteData);


export default router;