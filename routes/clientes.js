import express from "express"
import auth from "../middleware/auth.js"

const router = express.Router()

router.get("/", auth, (req, res) => {

    res.json({
        modulo: "Clientes",
        usuario: req.session.usuario
    })

})

export default router
