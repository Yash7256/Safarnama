import { randomBytes } from 'crypto'
import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { getUserByEmail, supabase, updateUser } from '../db/index.js'

const router = Router()

router.post('/forgot-password', async (req, res, next) => {
  try {
    const { email } = req.body

    if (!email) {
      return res.status(400).json({ error: 'Email is required' })
    }

    const user = await getUserByEmail(email)
    if (!user) {
      return res.json({ message: 'If that email exists, a reset link has been sent' })
    }

    const resetToken = randomBytes(32).toString('hex')
    const expiry = new Date(Date.now() + 60 * 60 * 1000)

    await updateUser(user.id, {
      reset_token: resetToken,
      reset_token_expiry: expiry.toISOString(),
    })

    console.log(`\n[DEV] Password reset token for ${email}: ${resetToken}\n`)

    res.json({ message: 'If that email exists, a reset link has been sent' })
  } catch (err) {
    next(err)
  }
})

router.post('/reset-password', async (req, res, next) => {
  try {
    const { token, password } = req.body

    if (!token || !password) {
      return res.status(400).json({ error: 'Token and password are required' })
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' })
    }

    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('reset_token', token)
      .maybeSingle()

    if (error) throw error
    if (!user || !user.reset_token_expiry) {
      return res.status(400).json({ error: 'Invalid or expired token' })
    }

    if (new Date(user.reset_token_expiry) < new Date()) {
      return res.status(400).json({ error: 'Token has expired' })
    }

    const passwordHash = await bcrypt.hash(password, 10)

    await updateUser(user.id, {
      password_hash: passwordHash,
      reset_token: null,
      reset_token_expiry: null,
    })

    res.json({ message: 'Password reset successful' })
  } catch (err) {
    next(err)
  }
})

export default router
