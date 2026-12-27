import { UserPreview } from './UserPreview.jsx'

export function UserList({ users, onRemoveUser }) {
    return (
        <ul className="user-list">
            {users.map(user => (
                <li key={user._id}>
                    <UserPreview
                        user={user}
                        onRemoveUser={onRemoveUser}
                    />
                </li>
            ))}
        </ul>
    )
}