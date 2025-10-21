
import { Im500Px } from "react-icons/im";
function Encabezado() {
  return (
    <>
        <header className="encabezado">
            <h1 className="logo"><Im500Px /></h1>
            <nav className="menu">
                <a href="">Login</a>
                <a href="">Agregar Usuario</a>
                <a href="">Eliminar Usuario</a>
            </nav>
        </header>
    </>
  )
}

export default Encabezado