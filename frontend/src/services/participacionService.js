import axios from 'axios'

//GET 
const getParticipaciones = () => {
    try{
        const resp = axios.get(`http://localhost:3001/participaciones`)
        return resp.data 
    }
    catch(error){
        console.log('Se produjo un error en el GET participaciones')
    }
};

//GET POR FILTRO 
const getParticipacionesFiltrados = async (filtro) => {
    let url = `http://localhost:3001/participaciones?`;
  
    if (filtro) {
      url += `idPiloto=${(filtro)}`;
    }
    try {
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error("Error al obtener participaciones:", error);
    }
  };
  
//POST 
const postParticipaciones = async (reg) => {
    try {
      const response = await axios.post(`http://localhost:3001/participaciones`, reg);
      return response; // Devuelve la respuesta completa
    } catch (error) {
      console.error("Error al hacer el post:", error);
      throw error; // Lanza el error para que sea manejado en el componente
    }
  };

//ACTUALIZAR
// const putParticipaciones = async (participaciones) => {
//     try{
//         console.log(participaciones); // CAMBIARLO SEGUN EL NOMBRE QUE COLOQUEMOS CUANDO HAGAMOS EL COMPONENTE
//         await axios.put(`http://localhost:3001/participaciones/${participaciones.idparticipaciones...participaciones..}`, participaciones, {
//         })
//     }
//     catch(error){
//         console.log('Se produjo un error al ACTUALIZAR', error)
//     }
// }; 

//DELETE 
const deleteParticipaciones = async (idParticipaciones) => {
    try{
        const resp = await axios.get(`http://localhost:3001/participaciones/${idParticipaciones}`)
        if (resp){
        await axios.delete(`http://localhost:3001/participaciones/${idParticipaciones}`)}
    }
    catch(error){
        console.log('ERROR AL ELIMINAR LOS DATOS DEL participaciones')
    }
  };
  
// GET BY ID 
const getParticipacioneslById = async (idParticipaciones) => {
  const response = await axios.get(`http://localhost:3001/participaciones/${idParticipaciones}`)
  return response.data
};

export default {getParticipaciones, getParticipacionesFiltrados, 
  //putParticipaciones,  
  deleteParticipaciones, postParticipaciones, getParticipacioneslById}