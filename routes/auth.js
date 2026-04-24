import express from "express"

const router = express.Router()

router.get("/login", (req,res)=>{
    res.send("login endpoint activo")
})




router.post("/login", (req, res) => {

    console.log("BODY:", req.body)
    const { usuario, password } = req.body

    if (usuario === "admin" && password === "1234") {

        req.session.usuario = usuario 
        console.log("SESSION:", req.session)
        console.log("Usuario logueado:", req.session.usuario)

        res.json({
            mensaje: "Login correcto"
        })

    } else {

        res.status(401).json({
            error: "Usuario o contraseña incorrectos"
        })

    }

})

router.get("/logout", (req, res) => {

    req.session.destroy()

    res.json({
        mensaje: "Sesion cerrada"
    })

})

export default router