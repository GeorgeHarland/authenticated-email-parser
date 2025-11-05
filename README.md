# Email Parser Application

A full-stack app that lets users upload email chains and extract structured data from them.

Written in react, node/express, with TypeScript.

Auth - Simple JWT tokens with bcrypt password hashing. Login creates a token that's required for all email operations.

Email parsing - Uses regex to extract headers (From, To, Subject) and splits email chains on common separators like "-----Original Message-----". Each email gets parsed into structured data: sender, recipients, subject, timestamp, and body text.

Extracts:
- Sender email address
- Recipients (To/CC)
- Subject lines
- Message timestamps
- Individual email bodies (split from chains)

#### Quick Start
```bash
# in seperate terminals:
cd backend && npm install && npm run dev
cd frontend && npm install && npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:3001

#### How to Use

1. Register with any username/password
2. Upload a .txt email file or paste email text
3. Click on parsed emails to view extracted data

#### Limitations and future improvements

- File format - Could support more email formats (.eml, .msg)
- Storage - In-memory only, a document databse would suit the email storage
- Email parsing - Could be iteratively improved on
- Search/filters, and similar UI improvements
- Strict passwords

#### Example email template

In example/email-chain.txt
