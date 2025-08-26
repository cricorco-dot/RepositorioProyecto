import futbol from './futbol.jpg';
import videojuegos from './videojuegos.jpg';
import gym from './gym.jpg';

function Pasatiempos(){
    return(
            <>
            <div className='perfil-seccion'>
                <h3>Pasatiempos</h3>  
            </div> 
            <table width="100%">
              <td>
                <img src={futbol}
                     alt="Foto de perfil"
                     className="perfil-pasatiempo"
                />
              </td>
              <td>
                <img src={videojuegos}
                     alt="Foto de perfil"
                     className="perfil-pasatiempo"
                />    
              </td>
              <td>
                <img src={gym}
                     alt="Foto de perfil"
                     className="perfil-pasatiempo"
                />    
              </td>
            </table>
            </>        
    )
}

export default Pasatiempos;

