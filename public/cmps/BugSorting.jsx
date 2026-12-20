const { useState, useEffect } = React

export function BugSorting({ sortBy, onSetSortBy }) {

    function handleChange({ target }) {
        const { name, value, checked } = target
        const newValue = name === 'desc' ? (checked ? -1 : 1) : value

        onSetSortBy({ [name]: newValue })
    }

    return (
        <section className="bug-sorting">
            <select
                name="type"
                value={sortBy.type}
                onChange={handleChange}
            >
                <option value="">Sort By</option>
                <option value="title">Title</option>
                <option value="severity">Severity</option>
            </select>

            <label>
                <input
                    type="checkbox"
                    name="desc"
                    checked={sortBy.desc === -1}
                    onChange={handleChange}
                />
                Descending
            </label>
        </section>
    )
}