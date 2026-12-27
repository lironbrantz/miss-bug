const { Link } = ReactRouterDOM

import { BugPreview } from './BugPreview.jsx'

export function BugList({ bugs, onRemoveBug, onEditBug, user }) {

    function canEditBug(bug) {
        if (!user) return false
        if (user.isAdmin) return true
        if (!bug.creator) return false

        return bug.creator._id === user._id
    }

    if (!bugs) return <div>Loading...</div>
    return <ul className="bug-list">
        {bugs.map(bug => (
            <li key={bug._id}>
                <BugPreview bug={bug} />
                <section className="actions">
                    <button><Link to={`/bug/${bug._id}`}>Details</Link></button>

                    {canEditBug(bug) && (
                        <>
                            <button onClick={() => onEditBug(bug)}>Edit</button>
                            <button onClick={() => onRemoveBug(bug._id)}>x</button>
                        </>
                    )}
                </section>
            </li>
        ))}
    </ul >
}
