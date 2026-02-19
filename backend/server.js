import e from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import connectDb from './scr/db/db.config.js'




dotenv.config()
const app = e()

app.use(cors)
app.use(e.json())
app.use(cookieParser())


connectDb()


app.listen(5000, () => {
    console.log('server started in port no. 5000')
})