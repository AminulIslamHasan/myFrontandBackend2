const express = require('express')
const mongoose = require('mongoose')
require('dotenv').config()
const cors = require('cors')
const app = express()
const port = process.env.PORT

const blogRouter = require('./SRC/Routes/blog.routes')
app.use(express.json())
app.use(cors())

// USER: humanofvirs_db_user
// password: k59gzreyMeNPhYPN

const dataBaseConnect = async () => {
  try {
    await mongoose.connect(process.env.DB_URL)
    console.log('DAtabase connection')
  } catch (error) {
    console.log('Database not conncetion ' + error)
  }
}

// console.log(process.env.PORT);
app.use('/', blogRouter)

app.get('/', (req, res) => {
  res.send('Hellow')
})
app.get('/1', (req, res) => {
  res.end('bash')
})

app.listen(port, (err) => {
  if (err) {
    console.log('server is not run')
  } else {
    console.log(`server is run ${port}`)
    dataBaseConnect()
  }
})
