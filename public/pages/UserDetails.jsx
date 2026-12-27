const { useState, useEffect } = React

import { userService } from '../services/user.service.js'
import { bugService } from '../services/bug.service.js'
import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service.js'
import { BugList } from '../cmps/BugList.jsx'

export function UserDetails() {
    const user = userService.getLoggedinUser()
    const [bugs, setBugs] = useState([])

    useEffect(() => {
        if (user) loadUserBugs()
    }, [])

    function loadUserBugs() {
        bugService.query({ userId: user._id })
            .then(({ bugs }) => {
                setBugs(bugs)
            })
    }
    function onEditBug(bug) {
        const severity = +prompt('New severity?', bug.severity)
        const bugToSave = { ...bug, severity }

        bugService.save(bugToSave)
            .then(() => {
                loadUserBugs()
                showSuccessMsg('Bug updated')
            })
            .catch(err => showErrorMsg('Cannot update bug', err))
    }
    function onRemoveBug(bugId) {
        bugService.remove(bugId)
            .then(() => {
                loadUserBugs()
                showSuccessMsg('Bug removed')
            })
            .catch(err => showErrorMsg('Cannot remove bug', err))
    }
    if (!user) return <div>Please login</div>

    return (
        <section className="user-details">
            <h2>Hello {user.fullname}</h2>

            <BugList
                bugs={bugs}
                onRemoveBug={onRemoveBug}
                onEditBug={onEditBug}
            />
        </section>
    )
}