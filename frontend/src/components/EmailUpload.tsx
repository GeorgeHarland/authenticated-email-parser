import { useState, useRef } from 'react'

interface EmailUploadProps {
    onUploadSuccess: () => void
}

const EmailUpload = ({ onUploadSuccess }: EmailUploadProps) => {
    const [uploading, setUploading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [showTextInput, setShowTextInput] = useState(false)
    const [emailText, setEmailText] = useState('')
    const fileInputRef = useRef<HTMLInputElement>(null)

    const handleFileUpload = async (file: File) => {
        setUploading(true)
        setError('')
        setSuccess('')

        try {
            const formData = new FormData()
            formData.append('email', file)

            const token = localStorage.getItem('token')
            const response = await fetch('http://localhost:3001/api/emails/upload', {
                method: 'POST',
                headers: {
                'Authorization': `Bearer ${token}`
                },
                body: formData
            })

            if (!response.ok) {
                throw new Error('Upload failed')
            }

            setSuccess('Email uploaded successfully.')
            onUploadSuccess()
            if (fileInputRef.current) fileInputRef.current.value = ''
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Upload failed')
        } finally {
            setUploading(false)
        }
    }

    const handleTextSubmit = async () => {
        if (!emailText.trim()) return

        setUploading(true)
        setError('')
        setSuccess('')

        try {
            const token = localStorage.getItem('token')
            const response = await fetch('http://localhost:3001/api/emails/parse-text', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ emailText })
            })

            if (!response.ok) {
                throw new Error('Parse failed')
            }

            setSuccess('Email parsed successfully.')
            onUploadSuccess()
            setEmailText('')
            setShowTextInput(false)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Parse failed')
        } finally {
            setUploading(false)
        }
    }

return (
    <div className="bg-white p-6 rounded-lg border border-gray-300">
        <h2 className="text-xl font-semibold mb-4">Upload Email</h2>
      
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-4">
            <p className="text-gray-500 mb-4">Upload email file (.txt)</p>
            <input
                ref={fileInputRef}
                type="file"
                accept=".txt"
                onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
                className="hidden"
            />
            <button 
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-400"
            >
                {uploading ? 'Uploading...' : 'Choose File'}
            </button>
        </div>

        <div className="text-center">
            <button
                onClick={() => setShowTextInput(!showTextInput)}
                className="text-blue-500 underline"
            >
                Or paste email text
            </button>
        </div>

        {showTextInput && (
            <div className="mt-4 border border-gray-200 rounded p-4">
                <textarea
                value={emailText}
                onChange={(e) => setEmailText(e.target.value)}
                placeholder="Paste your email content here..."
                className="w-full h-32 p-2 border border-gray-300 rounded resize-none"
                />
                <div className="flex justify-end gap-2 mt-2">
                <button
                    onClick={() => setShowTextInput(false)}
                    className="px-4 py-2 text-gray-600"
                >
                    Cancel
                </button>
                <button
                    onClick={handleTextSubmit}
                    disabled={uploading || !emailText.trim()}
                    className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-400"
                >
                    {uploading ? 'Parsing...' : 'Parse Email'}
                </button>
                </div>
            </div>
        )}

        {success && (
            <div className="mt-4 p-3 bg-green-100 border border-green-300 rounded text-green-700">
            {success}
            </div>
        )}

        {error && (
            <div className="mt-4 p-3 bg-red-100 border border-red-300 rounded text-red-700">
                {error}
            </div>
        )}
    </div>
    )
}

export default EmailUpload
