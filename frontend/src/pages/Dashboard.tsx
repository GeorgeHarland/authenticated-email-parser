import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import EmailUpload from '../components/EmailUpload'

const DashboardPage = () => {
    const [emails, setEmails] = useState([])
    const [loading, setLoading] = useState(true)
    const [selectedEmail, setSelectedEmail] = useState(null)
    const { logout } = useAuth()

    const fetchEmails = async () => {
        try {
            const token = localStorage.getItem('token')
            const response = await fetch('http://localhost:3001/api/emails', {
                headers: { 'Authorization': `Bearer ${token}` }
            })
            
            if (response.ok) {
                const data = await response.json()
                setEmails(data.emails)
            }
        } catch (error) {
            console.error('Failed to fetch emails:', error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchEmails()
    }, [])

    return (
        <div className="max-w-6xl mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Email Dashboard</h1>
                <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded">
                    Logout
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <EmailUpload onUploadSuccess={fetchEmails} />

                <div className="bg-white p-6 rounded-lg border border-gray-300">
                    <h2 className="text-xl font-semibold mb-4">Parsed Emails ({emails.length})</h2>
                    {loading ? (
                        <p>Loading...</p>
                    ) : emails.length === 0 ? (
                        <p className="text-gray-500">No emails uploaded yet</p>
                    ) : (
                        <div className="space-y-3">
                            {emails.map((email: any) => (
                                <div 
                                    key={email.id} 
                                    className="border border-gray-200 rounded p-3 cursor-pointer hover:bg-gray-50"
                                    onClick={() => setSelectedEmail(email)}
                                >
                                    <h3 className="font-medium">{email.subject}</h3>
                                    <p className="text-sm text-gray-600">
                                        {email.emails.length} email{email.emails.length > 1 ? 's' : ''} in chain
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {new Date(email.uploadedAt).toLocaleDateString()}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Email Details Modal */}
            {selectedEmail && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-4xl w-full max-h-[80vh] overflow-hidden">
                        <div className="flex justify-between items-center p-6 border-b">
                            <h2 className="text-xl font-bold">{selectedEmail.subject}</h2>
                            <button 
                                onClick={() => setSelectedEmail(null)}
                                className="text-gray-500 hover:text-gray-700 text-2xl"
                            >
                                ×
                            </button>
                        </div>
                        
                        <div className="p-6 overflow-y-auto max-h-[60vh]">
                            {selectedEmail.emails.map((email: any, index: number) => (
                                <div key={index} className="mb-6 border-b border-gray-200 pb-4">
                                    <div className="grid grid-cols-2 gap-4 mb-3 text-sm">
                                        <div><strong>From:</strong> {email.sender}</div>
                                        <div><strong>To:</strong> {email.recipients.join(', ')}</div>
                                        <div><strong>Subject:</strong> {email.subject}</div>
                                        <div><strong>Date:</strong> {new Date(email.timestamp).toLocaleString()}</div>
                                    </div>
                                    <div className="bg-gray-50 p-3 rounded">
                                        <pre className="whitespace-pre-wrap text-sm">{email.body}</pre>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default DashboardPage
