import express from "express"
import session from "express-session"
import bodyParser from "body-parser"

import authRoutes from "./routes/auth.js"
import reportesRoutes from "./routes/reportes.js"
import mantenimientoRoutes from "./routes/mantenimiento.js"
import viajesRoutes from "./routes/viajes.js"
import choferesRoutes from "./routes/choferes.js"
import clientesRoutes from "./routes/clientes.js"
import listEndpoints from "express-list-endpoints"


const app = express()

app.use(bodyParser.json())

app.use(session({
    secret: "secreto123",
    resave: false,
    saveUninitialized: true
}))

// ruta pública
app.get("/", (req, res) => {
    res.send("Ruta pública")
})

// login
app.use("/auth", authRoutes)

// rutas protegidas
app.use("/reportes", reportesRoutes)
app.use("/mantenimiento", mantenimientoRoutes)
app.use("/viajes", viajesRoutes)
app.use("/choferes", choferesRoutes)
app.use("/clientes", clientesRoutes)

app.listen(3000, () => {
    console.log("Servidor corriendo en puerto 3000")
    
    const rutas = listEndpoints(app)
    console.table(rutas)
    


})


