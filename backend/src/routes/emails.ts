import express, { Request, Response } from 'express'
import multer from 'multer'
import { EmailParser } from '../services/emailParser'
import { authenticateToken } from '../middleware/auth'

const router = express.Router()
const emailParser = new EmailParser()

const userEmails: Record<string, any[]> = {}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'text/plain' || file.originalname.endsWith('.txt')) {
      cb(null, true)
    } else {
      cb(new Error('Only .txt files allowed'))
    }
  }
})

interface AuthRequest extends Request {
  userId?: string
}

router.use(authenticateToken)

router.post('/upload', upload.single('email'), (req: AuthRequest, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' })
    }

    const emailText = req.file.buffer.toString('utf-8')
    const parsedEmail = emailParser.parseEmailText(emailText)

    if (!userEmails[req.userId!]) {
      userEmails[req.userId!] = []
    }
    userEmails[req.userId!].push(parsedEmail)

    res.json({ message: 'Email parsed successfully', email: parsedEmail })
  } catch (error) {
    res.status(500).json({ error: 'Failed to parse email' })
  }
})

router.post('/parse-text', (req: AuthRequest, res: Response) => {
  try {
    const { emailText } = req.body
    
    if (!emailText) {
      return res.status(400).json({ error: 'Email text required' })
    }

    const parsedEmail = emailParser.parseEmailText(emailText)

    if (!userEmails[req.userId!]) {
      userEmails[req.userId!] = []
    }
    userEmails[req.userId!].push(parsedEmail)

    res.json({ message: 'Email parsed successfully', email: parsedEmail })
  } catch (error) {
    res.status(500).json({ error: 'Failed to parse email' })
  }
})

router.get('/', (req: AuthRequest, res: Response) => {
  const emails = userEmails[req.userId!] || []
  res.json({ emails })
})

export default router
