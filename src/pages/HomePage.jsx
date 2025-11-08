import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/home.css'

export default function Home() {
    const navigate = useNavigate()

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (!token) {
            navigate('/login')
        }
    }, [navigate])

    const handleLogout = () => {
        localStorage.removeItem('token')
        navigate('/login')
    }

    return (
        <div className="home-container">
            <div className="home-card">
                <div className="d-flex justify-content-between align-items-center">
                    <h2 className="welcome">Chào mừng trở lại 🎉</h2>
                    <button className="btn logout-btn" onClick={handleLogout}>
                        Đăng xuất
                    </button>
                </div>
                <hr />
                <p>Đây là trang chính — chỉ truy cập được khi đã đăng nhập.</p>
            </div>
        </div>
    )
}
