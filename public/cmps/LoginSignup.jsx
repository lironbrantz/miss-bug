import { showErrorMsg, showSuccessMsg } from '../services/event-bus.service.js'
import { userService } from '../services/user.service.js'
import { LoginForm } from './LoginForm.jsx'

const { useState } = React

export function LoginSignup({ setUser }) {
    const [isSignup, setIsSignUp] = useState(false)

    function onLogin(credentials) {
        if (isSignup) signup(credentials)
        else login(credentials)
    }

    function login(credentials) {
        userService.login(credentials)
            .then(user => {
                setUser(user)
                showSuccessMsg('Logged in successfully')
            })
            .catch(err => showErrorMsg('Cannot login', err))
    }

    function signup(credentials) {
        userService.signup(credentials)
            .then(user => {
                setUser(user)
                showSuccessMsg('Signup successful')
            })
            .catch(err => showErrorMsg('Cannot signup', err))
    }

    return (
        <section className="login">
            <LoginForm onLogin={onLogin} isSignup={isSignup} />

            <button onClick={() => setIsSignUp(prev => !prev)}>
                {isSignup ? 'Already registered? Login' : 'New user? Signup'}
            </button>
        </section>
    )
}