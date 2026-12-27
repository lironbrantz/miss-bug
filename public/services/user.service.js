
const BASE_URL = `/api/user/`
const AUTH_BASE_URL = '/api/auth/'
const STORAGE_KEY_LOGGEDIN_USER = 'loggedinUser'


export const userService = {
    query,
    signup,
    login,
    logout,
    getById,
    remove,
    getLoggedinUser,
    getEmptyCredentials
}

function query() {
    return axios
        .get(BASE_URL).then(res => res.data)
}

function signup(credentials) {
    return axios
        .post(AUTH_BASE_URL + 'signup', credentials)
        .then(res => res.data)
        .then(miniUser => {
            _setLoggedinUser(miniUser)
            return miniUser
        })
}

function login({ username, password }) {
    return axios
        .post(AUTH_BASE_URL + 'login', { username, password })
        .then(res => res.data)
        .then(miniUser => {
            _setLoggedinUser(miniUser)
            return miniUser
        })
}

function logout() {
    return axios
        .post(AUTH_BASE_URL + 'logout')
        .then(() => {
            sessionStorage.removeItem(STORAGE_KEY_LOGGEDIN_USER)
        })
}

function getById(userId) {
    return axios.get(BASE_URL + userId).then(res => res.data)
}
function remove(userId) {
    return axios.delete(BASE_URL + userId).then(res => res.data)
}
function getLoggedinUser() {
    const userJson = sessionStorage.getItem(STORAGE_KEY_LOGGEDIN_USER)
    return JSON.parse(userJson)
}

function getEmptyCredentials() {
    return {
        username: '',
        password: '',
        fullname: '',
    }
}

function _setLoggedinUser(user) {
    const userToSave = {
        _id: user._id,
        fullname: user.fullname,
        isAdmin: user.isAdmin,
    }
    sessionStorage.setItem(STORAGE_KEY_LOGGEDIN_USER, JSON.stringify(userToSave))
    return userToSave
}


