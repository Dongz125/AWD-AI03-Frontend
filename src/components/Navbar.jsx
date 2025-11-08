import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
    const navigate = useNavigate()

    const handleLogout = () => {
        localStorage.removeItem('token')
        navigate('/login')
    }

    return (
        <nav style={{ padding: '10px', background: '#f0f0f0' }}>
            <Link to="/home" style={{ marginRight: '10px' }}>
                Home
            </Link>
            <button onClick={handleLogout}>Đăng xuất</button>
        </nav>
    )
}

export default Navbar
