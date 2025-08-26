import hamburguesa from './hamburguesa.jpg';
import pizza from './pizza.jpg';
import pollo from './pollo.jpg';         
         
function Comidas(){         
         return(
            <>         
         <div className='perfil-seccion'>
            <h3>Comidas Favoritas</h3>  
          </div>           
          <table width="100%">
            <td>
              <img src={hamburguesa}
                   alt="Foto de perfil"
                   className="perfil-pasatiempo"
              />
            </td>
            <td>
              <img src={pizza}
                   alt="Foto de perfil"
                   className="perfil-pasatiempo"
              />    
            </td>
            <td>
              <img src={pollo}
                   alt="Foto de perfil"
                   className="perfil-pasatiempo"
              />    
            </td>            
          </table>
          </>
          )
}

export default Comidas;
