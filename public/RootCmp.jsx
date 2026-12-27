const Router = ReactRouterDOM.HashRouter
const { Route, Routes } = ReactRouterDOM
const { useState } = React

import { UserMsg } from './cmps/UserMsg.jsx'
import { AppHeader } from './cmps/AppHeader.jsx'
import { AppFooter } from './cmps/AppFooter.jsx'
import { Home } from './pages/Home.jsx'
import { BugIndex } from './pages/BugIndex.jsx'
import { BugDetails } from './pages/BugDetails.jsx'
import { AboutUs } from './pages/AboutUs.jsx'
import { UserDetails } from './pages/UserDetails.jsx'
import { AdminDashboard } from './pages/AdminDashboard.jsx'
import { userService } from './services/user.service.js'

export function App() {
    const [user, setUser] = useState(userService.getLoggedinUser())

    return <Router>
        <div className="app-wrapper">
            <UserMsg />
            <AppHeader user={user} setUser={setUser} />
            <main className="container">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/bug" element={<BugIndex user={user} />} />
                    <Route path="/bug/:bugId" element={<BugDetails />} />
                    <Route path="/about" element={<AboutUs />} />
                    <Route path="/user" element={<UserDetails user={user} />} />
                    <Route path="/admin" element={<AdminDashboard />} />
                </Routes>
            </main>
            <AppFooter />
        </div>
    </Router>
}
