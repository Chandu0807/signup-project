require('dotenv').config()

const express = require('express')
const { Pool } = require('pg')
const cors = require('cors')
const bcrypt = require('bcrypt')

const app = express()

app.use(cors())
app.use(express.json())

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
})

app.get('/', (req,res)=>{
    res.send('Backend Running')
})

app.post('/signup', async (req,res)=>{

    const {
        full_name,
        username,
        email,
        phone,
        password
    } = req.body

    try{

        // USERNAME VALIDATION
        const usernameRegex =
            /^[a-zA-Z0-9_]{5,15}$/

        if(!usernameRegex.test(username)){

            return res.status(400).json({
                message:
                'Username must be 5-15 characters and only letters, numbers and underscore allowed'
            })
        }

        // PHONE VALIDATION
        const phoneRegex = /^[0-9]{10}$/

        if(!phoneRegex.test(phone)){

            return res.status(400).json({
                message:
                'Phone number must contain exactly 10 digits'
            })
        }

        // PASSWORD HASHING
        const hashedPassword =
            await bcrypt.hash(password,10)

        await pool.query(

            `INSERT INTO users
            (
                full_name,
                username,
                email,
                phone,
                password
            )

            VALUES($1,$2,$3,$4,$5)`,

            [
                full_name,
                username,
                email,
                phone,
                hashedPassword
            ]
        )

        res.json({
            message:'Signup successful'
        })

    } catch(err){

        console.log(err)

        res.status(500).json({
            message:'Server Error'
        })
    }
})

app.listen(8000, ()=>{
    console.log('Server running on port 8000')
})