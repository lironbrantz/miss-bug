import express from 'express'
import cookieParser from 'cookie-parser'
import { bugService } from './services/bug.service.js'
import { loggerService } from './services/logger.service.js'
import { userService } from './services/user.service.js'

const app = express()

app.use(cookieParser())
app.use(express.static('public'))
app.use(express.json())
app.set('query parser', 'extended')

app.get('/api/bug', (req, res) => {
    const filterBy = {
        txt: req.query.txt || '',
        minSeverity: +req.query.minSeverity || 0,
        labels: req.query.labels || '',
        sortBy: req.query.sortBy ? JSON.parse(req.query.sortBy) : {},
        userId: req.query.userId
    }

    if (req.query.pageIdx !== undefined) {
        filterBy.pageIdx = +req.query.pageIdx
    }

    bugService.query(filterBy)
        .then(bugs => res.send(bugs))
})

app.get('/api/bug/:bugId', (req, res) => {
    const { bugId } = req.params
    let viewedBugs = req.cookies.visitedBugs || []
    if (!viewedBugs.includes(bugId)) viewedBugs.push(bugId)
    if (viewedBugs.length > 3) return res.status(401).send('Wait for a bit')
    bugService.getById(bugId)
        .then(bug => {
            res.cookie('visitedBugs', viewedBugs, { maxAge: 1000 * 7 })
            res.send(bug)
        })
        .catch(err => {
            console.log('Error:', err)
            res.status(401).send('Cannot get bug')
        })
})

app.post('/api/bug', (req, res) => {
    const loginToken = req.cookies.loginToken
    const loggedinUser = userService.validateToken(loginToken)

    if (!loggedinUser)
        return res.status(401).send('Cannot add bug')

    const bug = req.body
    bug.creator = loggedinUser

    bugService.save(bug)
        .then(savedBug => res.send(savedBug))
        .catch(err => {
            loggerService.error('Cannot save bug', err)
            res.status(400).send('Cannot save bug')
        })
})

app.put('/api/bug', (req, res) => {
    const loginToken = req.cookies.loginToken
    const loggedinUser = userService.validateToken(loginToken)
    if (!loggedinUser)
        return res.status(401).send('Cannot edit bug')

    const bug = req.body
    bugService.save(bug, loggedinUser)
        .then(savedBug => res.send(savedBug))
        .catch(err => {
            loggerService.error('Cannot update bug', err)
            res.status(400).send('Cannot update bug')
        })
})


app.delete('/api/bug/:bugId', (req, res) => {
    const loginToken = req.cookies.loginToken
    const loggedinUser = userService.validateToken(loginToken)
    if (!loggedinUser)
        return res.status(401).send('Cannot remove bug')

    const { bugId } = req.params

    bugService.remove(bugId, loggedinUser)
        .then(() => res.send('Bug removed'))
        .catch(err => {
            loggerService.error('Cannot remove bug', err)
            res.status(400).send('Cannot remove bug')
        })
})
// User API

app.get('/api/user', (req, res) => {
    const loginToken = req.cookies.loginToken
    const loggedinUser = userService.validateToken(loginToken)

    if (!loggedinUser || !loggedinUser.isAdmin)
        return res.status(403).send('Not authorized to get users')

    userService.query()
        .then(users => res.send(users))
        .catch(err => {
            loggerService.error('Cannot get users', err)
            res.status(500).send('Cannot get users')
        })
})

app.get('/api/user/:userId', (req, res) => {
    const { userId } = req.params

    userService.getById(userId)
        .then(miniUser => res.send(miniUser))
        .catch(err => {
            loggerService.error('Cannot get user', err)
            res.status(404).send('Cannot get user')
        })
})

app.delete('/api/user/:userId', (req, res) => {
    const loginToken = req.cookies.loginToken
    const loggedinUser = userService.validateToken(loginToken)

    if (!loggedinUser || !loggedinUser.isAdmin)
        return res.status(403).send('Not authorized to remove user')

    const { userId } = req.params

    bugService.hasBugs(userId)
        .then(() => userService.remove(userId))
        .then(() => res.send('User removed'))
        .catch(err => {
            loggerService.error('Cannot remove user', err)

            if (err === 'Cannot remove user with bugs') {
                return res.status(400).send(err)
            }

            res.status(400).send('Cannot remove user')
        })
})


// Auth API

app.post('/api/auth/signup', (req, res) => {
    const credentials = req.body

    userService.signup(credentials)
        .then(miniUser => {
            const loginToken = userService.getLoginToken(miniUser)
            res.cookie('loginToken', loginToken)
            res.send(miniUser)
        })
        .catch(err => {
            res.status(401).send(err)
        })
})

app.post('/api/auth/login', (req, res) => {
    const loginCredentials = req.body

    userService.checkLogin(loginCredentials)
        .then(miniUser => {
            const loginToken = userService.getLoginToken(miniUser)
            res.cookie('loginToken', loginToken)
            res.send(miniUser)
        })
        .catch(err => {
            res.status(401).send(err)
        })
})

app.post('/api/auth/logout', (req, res) => {
    res.clearCookie('loginToken')
    res.send('Logged out')
})

const PORT = process.env.PORT || 3030

app.listen(PORT, () => {
    loggerService.info(`Server ready at port ${PORT}`)
})