import express from 'express'
import cors from 'cors'
const app = express()

// Config json
app.use(express.json())

// Solve cors
// const frontend = process.env.FRONTEND  || 'http://localhost:3000'
// console.log(frontend)
// app.use(cors({ credentials: true, origin: frontend}))

// Public folders for image
app.use(express.static('public'))

// Routes
app.use('/', PetController.getAll)
import { UserRotes } from './routes/UserRotes.js'
import { PetRoutes } from './routes/PetRoutes.js'
import { PetController } from './controllers/Petcontroller.js'
app.use('/users', UserRotes)
app.use('/pets', PetRoutes )

const port = process.env.PORT || 3000
app.listen(port)