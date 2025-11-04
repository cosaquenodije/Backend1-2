import mongoose from 'mongoose'
import 'dotenv/config'

async function conectarBD() {
    try{
        const respuestaMongo = await mongoose.connect(process.env.SECRET_MONGO)
        //mongoose.connect("mongodb://Localhost:27017/backend1")
        console.log("Conectado a MongoDB Atlas")
    }
    catch(err){
        console.log("Error de conexion a la BD" + err)
    }
}
export default conectarBD