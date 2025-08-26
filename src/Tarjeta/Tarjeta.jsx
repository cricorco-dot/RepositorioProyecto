import foto_perfil from './perfil.jpg';

function Tarjeta(){
    return(
            <>
            <img
              src={foto_perfil}
              alt="Foto de perfil"
              className="perfil-imagen"
            />
            <h2 className="perfil-nombre">Cristian Corella Conejo</h2>
            <div className='perfil-seccion'>
              <h3>Información general</h3>  
            </div>
            <div className="perfil-info">
              <p><strong>Profesión:</strong> Ingeniero en Sistemas</p>
              <p><strong>Universidad:</strong> Universidad Latina</p>
              <p><strong>Lugar de trabajo:</strong> Popular Pensiones</p>
              <p><strong>Puesto:</strong> Desarrollador</p>
            </div>            
            </>
    )
}

export default Tarjeta;