import { useState } from 'react'
import '../styles/login.css'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import userService from '../services/userService'

export default function Login() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleLogin = async (e) => {
        e.preventDefault()
        const res = await userService.login(email, password)

        if (res.status === 'success') {
            toast.success(res.message || 'Đăng nhập thành công!')
            localStorage.setItem('token', res.data)
            setTimeout(() => navigate('/home'), 1500)
        } else {
            toast.error(res.message || 'Đăng nhập thất bại!')
        }
    }

    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
            <div className="card shadow p-4" style={{ width: '400px' }}>
                <h3 className="text-center mb-4">Đăng nhập</h3>
                <form onSubmit={handleLogin}>
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            className="form-control"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Mật khẩu</label>
                        <input
                            type="password"
                            className="form-control"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary w-100">
                        Đăng nhập
                    </button>
                    <div className="text-center mt-3">
                        <a href="/register">Chưa có tài khoản? Đăng ký</a>
                    </div>
                </form>
            </div>
        </div>
    )
}
