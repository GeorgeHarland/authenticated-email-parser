import { useState, type FormEvent } from 'react'
import { useAuth } from '../contexts/AuthContext'

const LoginPage = () => {
    const [isLogin, setIsLogin] = useState(true)
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')


    const { login, register } = useAuth()

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        try {
            const { token } = isLogin
                ? await login(username, password)
                : await register(username, password)
            
            localStorage.setItem('token', token)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Authentication failed')
        }
    }

    return (
        <div className="m-4">
            <h1 className="text-xl font-semibold mb-4">
                {isLogin ? 'Login' : 'Register a new account'}
            </h1>
            
            <form onSubmit={handleSubmit} className="flex flex-col space-y-2">
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-[300px] px-3 py-2 border border-gray-300 rounded"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-[300px] px-3 py-2 border border-gray-300 rounded"
                />
                
                {error && (
                    <div className="text-red-600 text-sm">{error}</div>
                )}
                
                <button
                    type="submit"
                    className="w-[300px] bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
                >
                    {isLogin ? 'Sign In' : 'Sign Up'}
                </button>
            </form>

            <p className="mt-4 text-gray-600">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button
                    type="button"
                    onClick={() => setIsLogin(!isLogin)}
                    className="text-blue-600 hover:underline"
                >
                    {isLogin ? 'Sign up' : 'Sign in'}
                </button>
            </p>
        </div>
    )
}

export default LoginPage