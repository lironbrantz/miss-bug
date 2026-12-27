const { useState, useEffect } = React

import { bugService } from '../services/bug.service.js'
import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service.js'

import { BugFilter } from '../cmps/BugFilter.jsx'
import { BugList } from '../cmps/BugList.jsx'
import { BugSorting } from '../cmps/BugSorting.jsx'

const LABELS = ['critical', 'need-CR', 'dev-branch', 'famous', 'high', 'popular']

export function BugIndex({ user }) {
    const [bugs, setBugs] = useState([])
    const [filterBy, setFilterBy] = useState(bugService.getDefaultFilter())
    const [totalPageSize, setTotalPageSize] = useState(null)
    const [sortBy, setSortBy] = useState(bugService.getDefaultSortBy())

    useEffect(() => {
        loadBugs()
    }, [filterBy, sortBy])

    function loadBugs() {
        bugService.query(filterBy, sortBy)
            .then(({ bugs, totalPageSize }) => {
                setBugs(bugs)
                setTotalPageSize(totalPageSize)
            })
            .catch(err => console.log('err:', err))
    }

    function onRemoveBug(bugId) {
        bugService.remove(bugId)
            .then(() => {
                loadBugs()
                showSuccessMsg('Bug removed')
            })
            .catch(err => showErrorMsg('Cannot remove bug', err))
    }

    function onAddBug() {
        const bug = {
            title: prompt('Bug title?', 'Bug ' + Date.now()),
            severity: +prompt('Bug severity?', 3),
            description: prompt('Bug description?', 'Bug description')
        }

        bugService.save(bug)
            .then(() => {
                loadBugs()
                showSuccessMsg('Bug added')
            })
            .catch(err => showErrorMsg('Cannot add bug', err))
    }

    function onEditBug(bug) {
        const severity = +prompt('New severity?', bug.severity)
        const bugToSave = { ...bug, severity }

        bugService.save(bugToSave)
            .then(() => {
                loadBugs()
                showSuccessMsg('Bug updated')
            })
            .catch(err => showErrorMsg('Cannot update bug', err))
    }

    function onSetFilterBy(filterBy) {
        setFilterBy(prevFilter => ({
            ...prevFilter,
            ...filterBy,
            labels: prevFilter.labels,
            pageIdx: 0
        }))
    }

    function onSetSortBy(sortBy) {
        setSortBy(prevSort => ({
            ...prevSort,
            ...sortBy
        }))
    }

    function onChangePageIdx(diff) {
        setFilterBy(prevFilter => ({
            ...prevFilter,
            pageIdx: prevFilter.pageIdx + diff
        }))
    }

    function onToggleLabel(label) {
        setFilterBy(prevFilter => {
            const labels = prevFilter.labels || []

            const newLabels = labels.includes(label)
                ? labels.filter(currLabel => currLabel !== label)
                : [...labels, label]

            return {
                ...prevFilter,
                labels: newLabels,
                pageIdx: 0
            }
        })
    }

    return (
        <section className="bug-index main-content">

            <BugFilter
                filterBy={filterBy}
                onSetFilterBy={onSetFilterBy}
            />

            <section className="labels-filter">
                {LABELS.map(label => (
                    <label key={label}>
                        <input
                            type="checkbox"
                            checked={filterBy.labels.includes(label)}
                            onChange={() => onToggleLabel(label)}
                        />
                        {label}
                    </label>
                ))}
            </section>

            <BugSorting
                sortBy={sortBy}
                onSetSortBy={onSetSortBy}
            />

            <header>
                <h3>Bug List</h3>
                {user && <button onClick={onAddBug}>Add Bug</button>}
            </header>

            <BugList
                bugs={bugs}
                onRemoveBug={onRemoveBug}
                onEditBug={onEditBug}
                user={user}
            />

            <section className="pagination">
                <button
                    disabled={filterBy.pageIdx === 0}
                    onClick={() => onChangePageIdx(-1)}
                >
                    Previous
                </button>

                <span>
                    {filterBy.pageIdx + 1} / {totalPageSize}
                </span>

                <button
                    disabled={filterBy.pageIdx >= totalPageSize - 1}
                    onClick={() => onChangePageIdx(1)}
                >
                    Next
                </button>
            </section>

        </section>
    )
}