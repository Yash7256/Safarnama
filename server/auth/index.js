import { Router } from 'express'
import signUpRouter from './sign-up.js'
import signInRouter from './sign-in.js'
import forgotPasswordRouter from './forget-password.js'

const router = Router()

router.use(signUpRouter)
router.use(signInRouter)
router.use(forgotPasswordRouter)

export default router
