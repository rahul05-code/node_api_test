const express = require('express')
const router = express.Router()

// middleware that is specific to this router
// const timeLog = (req, res, next) => {
//   console.log('Time: ', Date.now())
//   next()
// }
// router.use(timeLog)

// define the home page route
router.get('/', (req, res) => {
  res.send('Student home page')
})

router.get('/details', (req, res) => {
  res.send('Rahul Kanzariya')
})

router.get('/university', (req, res) => {
  res.send('RKU')
})
// define the about route
router.get('/branch', (req, res) => {
  res.send('Computer Engineering')
})

module.exports = router
