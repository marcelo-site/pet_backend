import mongoose from "mongoose";

const MONGO_URL = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017'
const DB_NAME = process.env.DB_NAME || 'getapet'
async function main() {
    await mongoose.connect(`${MONGO_URL}/${DB_NAME}`
    // , {dbName: DB_NAME}
    )
    console.log('Conectou ao mongoose')
}

main().catch(err => console.log(err))

export { mongoose }