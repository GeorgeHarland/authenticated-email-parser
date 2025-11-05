import express, { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const router = express.Router()

// In memory users - temp
const users: { id: string; username: string; password: string }[] = []

const JWT_SECRET = process.env.JWT_SECRET || 'a1b2c3d4e5f6g7h8'

router.post('/register', async (req: Request, res: Response) => {
    try {
        const { username, password } = req.body

        if (users.find(u => u.username === username)) {
            return res.status(400).json({ error: 'User already exists' })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = {
            id: Date.now().toString(),
            username,
            password: hashedPassword
        }
        users.push(user)

        const token = jwt.sign({ userId: user.id }, JWT_SECRET)

        res.json({ token, user: { id: user.id, username: user.username } })
    } catch (error) {
        res.status(500).json({ error: 'Registration failed' })
    }
})

router.post('/login', async (req: Request, res: Response) => {
    try {
        const { username, password } = req.body

        const user = users.find(u => u.username === username)
        if (!user) {
            return res.status(400).json({ error: 'Invalid credentials' })
        }

        const validPassword = await bcrypt.compare(password, user.password)
        if (!validPassword) {
            return res.status(400).json({ error: 'Invalid credentials' })
        }

        const token = jwt.sign({ userId: user.id }, JWT_SECRET)

        res.json({ token, user: { id: user.id, username: user.username } })
    } catch (error) {
        res.status(500).json({ error: 'Login failed' })
    }
})

export default router
