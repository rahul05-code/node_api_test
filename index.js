const express = require('express')
const birds = require('./birds')
const student = require('./student')
const app = express()
const port = 3000

app.use(express.json());
app.all('/', (req, res) => res.send('Hello World! from all methods'))
app.get('/', (req, res) => res.send('Hello World!'))
app.use('/birds', birds)
app.use('/student', student)
app.post('/', (req, res) => res.send('From post'))
app.get('/food{s}', (req, res) => res.send('Food ? Foods'))

app.post('/addstudent', (req, res) => {
    const fname = req.body.fname;
    const lname = req.body.lname;
    res.send(`Welcome: ${fname} ${lname}`);
})

app.route('/book')
  .get((req, res) => {
    res.send('Get a random book')
  })
  .post((req, res) => {
    res.send('Add a book')
  })
  .put((req, res) => {
    res.send('Update the book')
  })

app.route('/userlogin')
  .post((req, res) => {
    const dob = req.body.dob;
    const regex = /^([0-2][0-9]|3[0-1])\/(0[1-9]|1[0-2])\/\d{2}$/;
    if(regex.test(dob)){
        res.send('')
    }

    res.send('Add a book')
  })





app.listen(port, () => console.log(`Example app listening on port ${port}!`))