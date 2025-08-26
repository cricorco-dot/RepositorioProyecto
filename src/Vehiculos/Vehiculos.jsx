import bugatti from './bugatti.jpg';
import ferrari from './ferrari.jpg';
import lambo from './lambo.jpg';

function Vehiculos(){
    return(
            <>
            <div className='perfil-seccion'>
              <h3>Carros Favoritos</h3>  
            </div>        
            <table width="100%">
              <td>
                <img src={bugatti}
                     alt="Foto de perfil"
                     className="perfil-pasatiempo"
                />
              </td>
              <td>
                <img src={ferrari}
                     alt="Foto de perfil"
                     className="perfil-pasatiempo"
                />    
              </td>
              <td>
                <img src={lambo}
                     alt="Foto de perfil"
                     className="perfil-pasatiempo"
                />    
              </td>           
            </table>
            </>        
    )
}

export default Vehiculos;