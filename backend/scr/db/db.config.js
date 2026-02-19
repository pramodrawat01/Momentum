import { connect } from "mongoose";

export default async function connectDb() {
    
    await connect(process.env.MONGO_DB_URI)
    .then(  () => {
        console.log('connected successully')
    })
    .catch((e) => {
        console.log('error in connecting with db', e)
    })
}