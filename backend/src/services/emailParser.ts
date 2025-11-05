interface ParsedEmail {
  sender: string
  recipients: string[]
  subject: string
  timestamp: Date
  body: string
}

interface EmailChain {
  id: string
  subject: string
  emails: ParsedEmail[]
  uploadedAt: Date
}

export class EmailParser {
  parseEmailText(emailText: string): EmailChain {
    const emailParts = this.splitEmailChain(emailText)
    
    const emails = emailParts.map(part => this.parseIndividualEmail(part))
    
    return {
      id: Date.now().toString(),
      subject: this.extractMainSubject(emails),
      emails,
      uploadedAt: new Date()
    }
  }

  private splitEmailChain(text: string): string[] {
    const separators = [
        /-----Original Message-----/,
        /^On .* wrote:$/m
    ]

    let parts = [text]
    
    for (const separator of separators) {
        const newParts: string[] = []
        for (const part of parts) {
            const split = part.split(separator)
            if (split.length > 1) {
                newParts.push(split[0])
                for (let i = 1; i < split.length; i++) {
                    newParts.push(split[i])
                }
            } else {
                newParts.push(part)
            }
        }
        parts = newParts
    }

    return parts.filter(part => part.trim().length > 20)
  }

  private parseIndividualEmail(emailText: string): ParsedEmail {
    const fromMatch = emailText.match(/From:\s*([^\n\r]+)/i)
    const toMatch = emailText.match(/To:\s*([^\n\r]+)/i)
    const subjectMatch = emailText.match(/Subject:\s*([^\n\r]+)/i)
    
    const lines = emailText.split('\n')
    let bodyStartIndex = 0
    for (let i = 0; i < lines.length; i++) {
        if (lines[i].trim() === '' && i < lines.length - 1) {
            bodyStartIndex = i + 1
            break
        }
    }
    
    const body = lines.slice(bodyStartIndex).join('\n').trim()
    
    return {
        sender: fromMatch ? fromMatch[1].trim() : 'Unknown Sender',
        recipients: toMatch ? [toMatch[1].trim()] : ['Unknown Recipient'],
        subject: subjectMatch ? subjectMatch[1].trim() : 'No Subject',
        timestamp: new Date(),
        body: body || 'No content found'
    }
  }

  private extractMainSubject(emails: ParsedEmail[]): string {
    if (emails.length === 0) return 'No Subject'
    
    let mainSubject = emails[0].subject
    let minRePrefixes = (mainSubject.match(/^Re:\s*/gi) || []).length

    for (const email of emails) {
      const rePrefixes = (email.subject.match(/^Re:\s*/gi) || []).length
      if (rePrefixes < minRePrefixes) {
        mainSubject = email.subject
        minRePrefixes = rePrefixes
      }
    }

    return mainSubject
  }
}
