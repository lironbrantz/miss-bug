import fs from 'fs'
import { utilService } from './util.service.js'

const bugs = utilService.readJsonFile('data/bug.json')

export const bugService = {
    query,
    save,
    getById,
    remove,
    hasBugs
}

const PAGE_SIZE = 5

function query(filterBy) {
    let filteredBugs = [...bugs]

    if (filterBy.txt) {
        const regex = new RegExp(filterBy.txt, 'i')
        filteredBugs = filteredBugs.filter(bug =>
            regex.test(bug.title)
        )
    }

    if (filterBy.minSeverity) {
        filteredBugs = filteredBugs.filter(bug =>
            bug.severity >= filterBy.minSeverity
        )
    }

    if (filterBy.labels) {
        const labelsToFilter = filterBy.labels

        filteredBugs = filteredBugs.filter(bug =>
            labelsToFilter.every(label => bug.labels.includes(label))
        )
    }
    if (filterBy.userId) {
        filteredBugs = filteredBugs.filter(
            bug => bug.creator._id === filterBy.userId
        )
    }
    const sortBy = filterBy.sortBy

    if (sortBy.type === 'severity') {
        filteredBugs.sort((b1, b2) =>
            sortBy.desc * (b1.severity - b2.severity)
        )
    } else if (sortBy.type === 'title') {
        filteredBugs.sort((b1, b2) =>
            sortBy.desc * b1.title.localeCompare(b2.title)
        )
    }

    const totalPageSize = Math.ceil(filteredBugs.length / PAGE_SIZE)

    if (filterBy.pageIdx !== undefined) {
        const startIdx = filterBy.pageIdx * PAGE_SIZE
        filteredBugs = filteredBugs.slice(startIdx, startIdx + PAGE_SIZE)
    }

    return Promise.resolve({
        bugs: filteredBugs,
        totalPageSize
    })
}

function getById(bugId) {
    const bug = bugs.find(bug => bug._id === bugId)

    if (!bug) return Promise.reject('Bug not found')
    else return Promise.resolve(bug)
}

function save(bugToSave, loggedinUser) {
    if (bugToSave._id) {
        const idx = bugs.findIndex(bug => bug._id === bugToSave._id)

        if (idx === -1)
            return Promise.reject('Bug not found')

        if (!loggedinUser || (bugs[idx].creator._id !== loggedinUser._id && !loggedinUser.isAdmin))
            return Promise.reject('Not authorized to update bug')

        bugs[idx].severity = bugToSave.severity
        bugToSave = bugs[idx]

    } else {
        bugToSave._id = utilService.makeId()
        bugToSave.createdAt = Date.now()
        bugToSave.labels = ['critical', 'need-CR']
        bugToSave.description = "Lorem ipsum dolor sit amet consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."

        bugs.push(bugToSave)
    }

    return _saveBugsToFile()
        .then(() => bugToSave)
}

function remove(bugId, loggedinUser) {
    const idx = bugs.findIndex(bug => bug._id === bugId)

    if (idx === -1)
        return Promise.reject('Bug not found')

    if (!loggedinUser || (bugs[idx].creator._id !== loggedinUser._id && !loggedinUser.isAdmin))
        return Promise.reject('Not authorized to remove bug')

    bugs.splice(idx, 1)

    return _saveBugsToFile()
}

function hasBugs(userId) {
    const hasBugs = bugs.some(bug => bug.creator._id === userId)

    if (hasBugs) return Promise.reject('Cannot remove user with bugs')

    return Promise.resolve()
}

function _saveBugsToFile() {
    return new Promise((resolve, reject) => {
        fs.writeFile('data/bug.json', JSON.stringify(bugs, null, 2), (err) => {
            if (err) {
                console.log(err)
                reject('Cannot write to file')
            } else {
                console.log('Wrote Successfully!')
                resolve()
            }
        })
    })
}