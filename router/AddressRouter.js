import express from 'express'
import { addressAdd, getAddress } from '../controller/AddressLogic.js'
import { protect } from '../middleware/prod_auth_middleware.js';
const router = express.Router()

router.post('/add',protect,addressAdd);
router.get('/:userId',protect, getAddress)

export default router;