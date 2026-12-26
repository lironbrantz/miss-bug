
const BASE_URL = `/api/user/`
const AUTH_BASE_URL = '/api/auth/'

export const userService = {
    query,
    signup,
    login,
    logout,
    getById,
    remove
}

function query() {
    return axios
        .get(BASE_URL).then(res => res.data)
}

function signup(credentials) {
    return axios
        .post(AUTH_BASE_URL + 'signup', credentials)
        .then(res => res.data)

}

function login({ username, password }) {
    return axios
        .post(AUTH_BASE_URL + 'login', { username, password })
        .then(res => res.data)
}

function logout() {
    return axios
        .post(AUTH_BASE_URL + 'logout')
        .then(res => res.data)
}

function getById(userId) {
    return axios.get(BASE_URL + userId).then(res => res.data)
}
function remove(userId) {
    return axios.delete(BASE_URL + userId).then(res => res.data)
}