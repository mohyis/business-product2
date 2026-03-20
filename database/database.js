const {Sequelize} = require('sequelize')

require('dotenv').config()

const dbHost = process.env.DB_HOST
const dbName = process.env.DB_NAME
const dbUserName = process.env.DB_USERNAME
const password = process.env.DB_PASSWORD

const sequelize = new Sequelize( dbName, dbUserName, password, {
    host: dbHost,
    dialect: 'mysql'
})
module.exports = sequelize