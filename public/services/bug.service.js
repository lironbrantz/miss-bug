
const BASE_URL = `/api/bug/`

export const bugService = {
    query,
    getById,
    save,
    remove,
    getDefaultFilter,
    getDefaultSortBy

}

function query(filterBy = {}, sortBy = {}) {
    const filterAndSort = { ...filterBy, sortBy }
    return axios.get(BASE_URL, { params: filterAndSort }).then(res => res.data)
}

function getById(bugId) {
    return axios.get(BASE_URL + bugId).then(res => res.data)
}

function remove(bugId) {
    return axios.delete(BASE_URL + bugId).then(res => res.data)
}

function save(bug) {
    if (bug._id) return axios.put(BASE_URL, bug).then(res => res.data)
    else
        return axios.post(BASE_URL, bug)
            .then(res => res.data)
}

function getDefaultFilter() {
    return {
        txt: '',
        minSeverity: '',
        labels: '',
        pageIdx: 0
    }
}

function getDefaultSortBy() {
    return {
        type: '',
        desc: 1
    }
}