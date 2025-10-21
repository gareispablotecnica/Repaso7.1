const db= require('../DataBase/db')
const {PasswordEncriptar}=require('../Utils/hash')

// ---> Generar el Método de Registrar
const UsuarioRegister=async(req,res)=>{
    // --> req : Front a Back
    // --> res : Back a Front
    const{User,Password,Name}=req.body;

    if(!User || !Password || !Name){
        console.error('Campos Vacios ❗')
        return res.status(400).json({Error:'Debe Completar todos los Campos'})
    }

    const query='SELECT * FROM Usuarios WHERE User=?'
    // ---> Query , Parametro , Error y Tabla de la BD
    db.get(query,[User],(Error,Tabla)=>{
        if(Error){
            console.error('La query es Incorrecta')
        }
        if(!Tabla){
            console.error('Usuario Existente')
            return res.status(404).json({Error: 'Ya se encuentra registrado'})
        }
    })

    const hash= PasswordEncriptar(Password)
    const query2='INSERT INTO Usuarios(User,Password,Name)VALUES(?,?,?)'

    if(!hash){
        console.error('La Contraseña no es valida')
            return res.status(404).json({Error:'Su contraseña no es valida'})
    }
    db.run(query2,[User,hash,Name],(Error)=>{
        if(Error){
            console.error('No se pudo Registrar')
            return res.status(500).json({Error:'Error en Server'})
        }
        res.json({
            mensaje: 'Usuario Registrado Correctamente ✅',
            ID:this.lastID,
            User
        })
    })
}

module.exports={UsuarioRegister}