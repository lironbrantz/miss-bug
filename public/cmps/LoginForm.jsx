import { userService } from '../services/user.service.js'

const { useState } = React

export function LoginForm({ onLogin, isSignup }) {
    const [credentials, setCredentials] = useState(
        userService.getEmptyCredentials()
    )

    function handleChange({ target }) {
        const { name, value } = target

        setCredentials(prevCredentials => ({
            ...prevCredentials,
            [name]: value
        }))
    }

    function handleSubmit(ev) {
        ev.preventDefault()
        onLogin(credentials)
    }

    return (
        <form className="login-form" onSubmit={handleSubmit}>
            <input
                type="text"
                name="username"
                value={credentials.username}
                onChange={handleChange}
                placeholder="Username"
                required
            />

            <input
                type="password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
                placeholder="Password"
                required
            />

            {isSignup && (
                <input
                    type="text"
                    name="fullname"
                    value={credentials.fullname}
                    onChange={handleChange}
                    placeholder="Full name"
                    required
                />
            )}

            <button type="submit">
                {isSignup ? 'Signup' : 'Login'}
            </button>
        </form>
    )
}