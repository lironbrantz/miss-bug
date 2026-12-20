import express from 'express'
import cookieParser from 'cookie-parser'
import { bugService } from './services/bug.service.js'
import { loggerService } from './services/logger.service.js'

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
        sortBy: req.query.sortBy ? JSON.parse(req.query.sortBy) : {}
    }
    if (req.query.pageIdx || req.query.pageIdx === 0)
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
    const bug = req.body
    bugService.save(bug)
        .then(savedBug => res.send(savedBug))
        .catch(err => {
            loggerService.error('Cannot save bug', err)
            res.status(400).send('Cannot save bug')
        })
})

app.put('/api/bug', (req, res) => {
    const bug = req.body
    bugService.save(bug)
        .then(savedBug => res.send(savedBug))
        .catch(err => {
            loggerService.error('Cannot update bug', err)
            res.status(400).send('Cannot update bug')
        })
})


app.delete('/api/bug/:bugId', (req, res) => {
    const { bugId } = req.params
    bugService.remove(bugId)
        .then(() => res.send('Bug removed'))
        .catch(err => {
            loggerService.error('Cannot remove bug', err)
            res.status(401).send('Cannot remove bug')
        })
})

app.listen(3030, () => loggerService.info('Server ready at port 3030'))