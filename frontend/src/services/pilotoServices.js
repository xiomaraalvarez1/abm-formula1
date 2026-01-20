import axios from 'axios'

//GET 
const getPilotos = async () => {
  try {
    const resp = await axios.get("http://localhost:3001/pilotos");
    return resp.data;
  } catch (error) {
    console.log("Se produjo un error en el GET piloto", error);
  }
};


//GET POR FILTRO 
const getPilotosFiltrados = async (filtro) => {
    let url = `http://localhost:3001/pilotos?`;
  
    if (filtro) {
      url += `nombre=${(filtro)}`;
    }
    try {
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error("Error al obtener piloto:", error);
    }
  };
  
//POST 
const postPilotos = async (reg) => {
    try {
      const response = await axios.post(`http://localhost:3001/pilotos`, reg);
      return response; // Devuelve la respuesta completa
    } catch (error) {
      console.error("Error al hacer el post:", error);
      throw error; // Lanza el error para que sea manejado en el componente
    }
  };

//ACTUALIZAR
const putPilotos = async (piloto) => {
  try {
    const response = await axios.put(
      `http://localhost:3001/pilotos/${piloto.idPiloto}`, piloto, 
      {
        nombre: piloto.nombre,
        apellido: piloto.apellido,
        nacionalidad: piloto.nacionalidad,
        fechaNacimiento: piloto.fechaNacimiento
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error al actualizar piloto:", error);
    throw error;
  }
};

// const putPilotos = async (piloto) => {
//     try{
//         console.log(piloto); // CAMBIARLO SEGUN EL NOMBRE QUE COLOQUEMOS CUANDO HAGAMOS EL COMPONENTE
//         await axios.put(`http://localhost:3001/pilotos${automovil.idautomovil...automovil..}`, piloto, {
//         })
//     }
//     catch(error){
//         console.log('Se produjo un error al ACTUALIZAR', error)
//     }
// }; 

//DELETE 
const deletePilotos = async (idPiloto) => {
    try{
        const resp = await axios.get(`http://localhost:3001/pilotos/${idPiloto}`)
        if (resp){
        await axios.delete(`http://localhost:3001/pilotos/${idPiloto}`)}
    }
    catch(error){
        console.log('ERROR AL ELIMINAR LOS DATOS DEL PILOTO')
    }
  };

// GET BY ID 
const getPilotoslById = async (idPilotos) => {
  const response = await axios.get(`http://localhost:3001/pilotos/${idPilotos}`)
  return response.data
};

export default {getPilotos, getPilotosFiltrados,postPilotos, 
  putPilotos, deletePilotos, getPilotoslById }