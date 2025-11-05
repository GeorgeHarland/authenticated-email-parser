import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth'
import emailRoutes from './routes/emails'

const PORT = 3001

const app = express()

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE']
}))

app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/emails', emailRoutes)

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
