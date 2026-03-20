const express = require('express')
require('dotenv').config();
const app = express()
const PORT = process.env.PORT || 7271
const productRouter = require('./router/productRouter')

const sequelize = require('./database/database')

app.use(express.json())
app.use(productRouter)

const database = async()=>{
    try {
        await sequelize.authenticate()
        console.log('connection established successfully')
    } catch (error) {
        console.log('unable to establish connection', error.message)
    }
}

database()

app.listen(PORT, ()=>{
    console.log('app is litening on port: ', PORT)
})