import { Link } from "react-router-dom";
import { isAuthenticated, logout } from "@/utils/auth";
export default function NavBar() {
    const authenticated = isAuthenticated();

    return (
        <div>
            <nav style={{padding: '20px', backgroundColor: '#f0f0f0'}}>
                <Link to="/" style={{marginRight: '10px'}}>Home</Link>
                <Link to='/about' style={{marginRight: '10px'}}>About</Link>
                <Link to='/contact' style={{marginRight: '10px'}}>Contact</Link>

                {!authenticated ? (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register" style={{ marginLeft: '10px' }}>Sign up</Link>
                    </>
                ) : (
                    <>
                    <Link to="/dashboard" style={{ marginRight: '10px' }}>Dashboard</Link>
                    <button onClick={() => logout()}>Logout</button>
                    </>
                )}
            </nav>

            <div style={{ padding: '20px', backgroundColor: '#e0e0e0' }}>
                <button >
                    Auth
                </button>
                </div>

                {/* All Routes */}
        </div>
    )
}