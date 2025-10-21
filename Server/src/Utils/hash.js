const Encriptar= require('bcrypt')
const Salto=10

// --> Método de Encriptar Contraseña
const PasswordEncriptar=async(Password)=>{
    const Seguridad= Encriptar.genSalt(Salto)
    return Encriptar.hash(Password,Seguridad)
}

// ---> Método de Comparar BD E input(REACT)
const CompararPassword=async(Password,Parametro)=>{
    return await Encriptar.compare(Password,Parametro)
}

module.exports={PasswordEncriptar,CompararPassword}
