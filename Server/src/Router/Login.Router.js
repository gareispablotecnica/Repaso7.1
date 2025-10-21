const Express= require('express')
const Rutas= Express.Router()

// --> Traemos Controller
const {UsuarioRegister}= require('../Controller/Login.Controller')

// -------> Navegador , Status y Registron(Método)
Rutas.post('/registrarUsuario',UsuarioRegister)

module.exports=Rutas;