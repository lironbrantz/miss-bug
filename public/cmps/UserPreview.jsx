export function UserPreview({ user, onRemoveUser }) {
    return (
        <article className="user-preview">
            <h3>{user.fullname}</h3>
            <p>Username: {user.username}</p>
            <p>ID: {user._id}</p>

            <button onClick={() => onRemoveUser(user._id)}>
                Remove
            </button>
        </article>
    )
}