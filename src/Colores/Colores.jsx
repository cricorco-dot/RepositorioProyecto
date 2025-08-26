import blanco from './blanco.jpg';
import negro from './negro.jpg';
import gris from './gris.jpg';

function Colores(){
    return(
            <>
            <div className='perfil-seccion'>
              <h3>Colores Favoritos</h3>  
            </div>          
            <table width="100%">
              <td>
                <img src={blanco}
                     alt="Foto de perfil"
                     className="perfil-color"
                />
              </td>
              <td>
                <img src={negro}
                     alt="Foto de perfil"
                     className="perfil-color"
                />    
              </td>
              <td>
                <img src={gris}
                     alt="Foto de perfil"
                     className="perfil-color"
                />    
              </td>
            </table>        
            </>
    )
}

export default Colores;