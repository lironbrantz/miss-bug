
const BASE_URL = `/api/bug/`

export const bugService = {
    query,
    getById,
    save,
    remove,
    getDefaultFilter
}

function query(filterBy = {}) {
return axios.get(BASE_URL, { params: filterBy }).then(res => res.data)
}

function getById(bugId) {
    return axios.get(BASE_URL + bugId).then(res => res.data)
}

function remove(bugId) {
    return axios.get(BASE_URL + bugId + ('/remove')).then(res => res.data)
}

function save(bug) {
    const url = BASE_URL + `save?createdAt=${bug.createdAt}&title=${bug.title}&severity=${bug.severity}&_id=${bug._id || ''}`

    return axios.get(url).then(res => res.data)
}

function getDefaultFilter() {
    return { txt: '', minSeverity: 0 }
}