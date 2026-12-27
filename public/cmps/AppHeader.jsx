const { NavLink } = ReactRouterDOM
const { useState } = React

import { userService } from '../services/user.service.js'
import { LoginSignup } from './LoginSignup.jsx'

export function AppHeader() {
    const [user, setUser] = useState(userService.getLoggedinUser())

    function onLogout() {
        userService.logout()
            .then(() => {
                setUser(null)
            })
    }

    return (
        <header className="app-header main-content single-row">
            <h1>Miss Bug</h1>

            {!user && <LoginSignup setUser={setUser} />}

            {user && (
                <div>
                    <p>Hello {user.fullname}</p>
                    <button onClick={onLogout}>Logout</button>
                </div>
            )}

            <nav>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/bug">Bugs</NavLink>
                <NavLink to="/about">About</NavLink>
                {user && <NavLink to="/user">Profile</NavLink>}
                {user && user.isAdmin && <NavLink to="/admin">Admin</NavLink>}
            </nav>
        </header>
    )
}