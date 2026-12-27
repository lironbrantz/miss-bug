const { useState, useEffect } = React

import { userService } from '../services/user.service.js'
import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service.js'
import { UserList } from '../cmps/UserList.jsx'

export function AdminDashboard() {
    const user = userService.getLoggedinUser()
    const [users, setUsers] = useState([])

    useEffect(() => {
        if (user && user.isAdmin) loadUsers()
    }, [])

    function loadUsers() {
        userService.query()
            .then(users => setUsers(users))
            .catch(err => console.log(err))
    }

    function onRemoveUser(userId) {
        userService.remove(userId)
            .then(() => {
                loadUsers()
                showSuccessMsg('User removed')
            })
            .catch(err => showErrorMsg('Cannot remove user', err))
    }

    if (!user || !user.isAdmin) {
        return <div>Access denied</div>
    }

    return (
        <section className="admin-dashboard">
            <h2>User Management</h2>

            <UserList
                users={users}
                onRemoveUser={onRemoveUser}
            />
        </section>
    )
}