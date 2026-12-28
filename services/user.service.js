import fs from 'fs'
import { utilService } from './util.service.js'
import Cryptr from 'cryptr'

const cryptr = new Cryptr(process.env.SECRET1 || 'missbug-dev-secret')
const users = utilService.readJsonFile('data/user.json')

export const userService = {
    query,
    signup,
    checkLogin,
    getLoginToken,
    validateToken,
    getById,
    remove
}

function query() {
    const publicUsers = users.map(user => ({
        _id: user._id,
        fullname: user.fullname,
        username: user.username,
    }))
    return Promise.resolve(publicUsers)
}


function signup({ fullname, username, password }) {
    if (!fullname || !username || !password)
        return Promise.reject('Incomplete credentials')
    const newUser = {
        _id: utilService.makeId(),
        fullname,
        username,
        password,
        isAdmin: false,
    }
    users.push(newUser)
    return _saveUsersToFile()
        .then(() => ({
            _id: newUser._id,
            fullname: newUser.fullname,
            isAdmin: newUser.isAdmin,
        }))
}


function checkLogin({ username, password }) {
    let user = users.find(
        user => user.username === username && user.password === password
    )
    if (!user) return Promise.reject('Invalid username or password')
    const miniUser = {
        _id: user._id,
        fullname: user.fullname,
        isAdmin: user.isAdmin
    }
    return Promise.resolve(miniUser)
}

function validateToken(loginToken) {
    if (!loginToken) return null

    const userJson = cryptr.decrypt(loginToken)
    const loggedinUser = JSON.parse(userJson)

    return loggedinUser
}

function getLoginToken(miniUser) {
    const userStr = JSON.stringify(miniUser)
    const token = cryptr.encrypt(userStr)

    return token
}

function getById(userId) {
    const user = users.find(user => user._id === userId)

    if (!user)
        return Promise.reject('User not found')

    const miniUser = {
        _id: user._id,
        fullname: user.fullname,
        username: user.username
    }

    return Promise.resolve(miniUser)
}

function remove(userId) {
    const idx = users.findIndex(user => user._id === userId)

    if (idx === -1)
        return Promise.reject('User not found')

    users.splice(idx, 1)

    return _saveUsersToFile()
}

function _saveUsersToFile() {
    return new Promise((resolve, reject) => {
        const content = JSON.stringify(users, null, 2)
        fs.writeFile('./data/user.json', content, err => {
            if (err) {
                console.error(err)
                return reject(err)
            }
            resolve()
        })
    })
}
