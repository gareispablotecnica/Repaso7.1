// --> Variable = Dependencia (Libreria)
const SQLite= require('sqlite3')
// --> Para Ubicar Elementos
const path= require('path')

// ---> Ubicacion + Nombre de la BD
const db_Ubicacion= path.resolve(__dirname,'db.db')

// ()=>{}
// ---> Creamos la Base de Datos junto a sus Tablas
const db= new SQLite.Database(db_Ubicacion,(Error)=>{
    // ---> Si hay un Error que lo indique
    if(Error){
        console.error('No se Pudo crear la BD ❗')
    }
    else{
        console.log('La BD se creo Correctamente ✅')
        // --> Run: Corre una Instruccion de la BD
        db.run(
            `
            CREATE TABLE IF NOT EXISTS Usuarios(
              ID INTEGER PRIMARY KEY AUTOINCREMENT,
              User TEXT UNIQUE,
              Password TEXT,
              Name TEXT
            )`,(Error)=>{
                if(Error){
                    console.error('No se Pudo Crear la Tabla Usuarios ❌')
                }
                else{
                    console.log('La Tabla Usuarios se creo Correctamente ✅')
                }
            }
        )
    }
})

module.exports=db;