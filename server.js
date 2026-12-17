import express from 'express'
import cookieParser from 'cookie-parser'
import { bugService } from './services/bug.service.js'

const app = express()

app.use(cookieParser())
app.use(express.static('public'))

app.get('/api/bug', (req, res) => {
    const filterBy = {
        txt: req.query.txt || '',
        minSeverity: +req.query.minSeverity || 0
    }
    bugService.query(filterBy)
        .then(bugs => res.send(bugs))
})

app.get('/api/bug/save', (req, res) => {
    const bugToSave = {
        _id: req.query._id,
        title: req.query.title,
        severity: +req.query.severity
    }
    bugService.save(bugToSave)
        .then(savedBug => res.send(savedBug))
        .catch(err => res.status(500).send('Error saving bug'))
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

app.get('/api/bug/:bugId/remove', (req, res) => {
    const { bugId } = req.params
    bugService.remove(bugId)
        .then(() => res.send('Bug removed'))
        .catch(err => res.status(500).send('Error removing bug'))
})

app.listen(3030, () => console.log('Server ready at port 3030'))