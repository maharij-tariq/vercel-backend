import express from 'express'
import { userData } from '../controller/user.js'
import { loginData } from '../controller/Login.js'
import { loginIpLimiter } from '../middleware/authRateLimiter.js'
const router = express.Router()


router.post('/signup',userData)
router.post('/login',loginIpLimiter,loginData)


export default router;