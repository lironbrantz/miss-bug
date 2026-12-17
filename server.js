import express from 'express'
import { bugService } from './services/bug.service.js'

const app = express()

app.use(express.static('public'))

app.get('/api/bug', (req, res) => {
    bugService.query()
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
    bugService.getById(bugId)
        .then(bug => res.send(bug))
        .catch(err => res.status(404).send('Bug not found'))
})

app.get('/api/bug/:bugId/remove', (req, res) => {
    const { bugId } = req.params
    bugService.remove(bugId)
        .then(() => res.send('Bug removed'))
        .catch(err => res.status(500).send('Error removing bug'))
})

app.listen(3030, () => console.log('Server ready at port 3030'))