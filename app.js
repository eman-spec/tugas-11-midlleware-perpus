const express = require('express')
const dotenv = require('dotenv')
const bodyParser = require('body-parser')
const userRoute = require('./routers/userRoute')
const auth = require('./midlleware/userAuth')
const logger = require('./midlleware/logger')
const app = express()

dotenv.config()

app.use(logger)
app.use(auth)
app.use(bodyParser.json())
app.use('/api/books', userRoute)

const PORT = process.env.PORT || 3000

app.listen(PORT, ()=>{
    console.log(`http://localhost:${PORT}/api/books`);
})