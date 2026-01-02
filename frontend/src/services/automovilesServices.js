import axios from 'axios'

//GET 
const getAutomoviles = async () => {
    try{
        const resp = await axios.get(`http://localhost:3001/automoviles`)
        return resp.data 
    }
    catch(error){
        console.log('Se produjo un error en el GET AUTOMOVILES')
    }
};

//GET POR FILTRO 
const getAutomovilesFiltrados = async (filtro) => {
    let url = `http://localhost:3001/automoviles?`;
  
    if (filtro) {
      url += `modelo=${(filtro)}`;
    }
    try {
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error("Error al obtener Automoviles:", error);
    }
  };

// GET BY ID 
const getAutomovilById = async (idAutomovil) => {
  const response = await axios.get(`http://localhost:3001/automoviles/${idAutomovil}`)
  return response.data
};

//POST 
const postAutomoviles = async (reg) => {
    try {
      console.log(reg)
      const response = await axios.post(`http://localhost:3001/automoviles`, reg);
      return response; // Devuelve la respuesta completa
    } catch (error) {
      console.error("Error al hacer el post:", error);
      throw error; // Lanza el error para que sea manejado en el componente
    }
  };

//ACTUALIZAR
const putAutomovil = async (automovil) => {
     try{
         console.log(automovil); // CAMBIARLO SEGUN EL NOMBRE QUE COLOQUEMOS CUANDO HAGAMOS EL COMPONENTE
         await axios.put(`http://localhost:3001/automoviles/${automovil.idAutomovil}`, automovil, {
         })
     }
     catch(error){
         console.log('Se produjo un error al ACTUALIZAR', error)
     }
 }; 

//DELETE 
const deleteAutomoviles = async (idAutomovil) => {
    try{
        const resp = await axios.get(`http://localhost:3001/automoviles/${idAutomovil}`)
        if (resp){
        await axios.delete(`http://localhost:3001/automoviles/${idAutomovil}`)}
    }
    catch(error){
        console.log('ERROR AL ELIMINAR LOS DATOS DEL AUTOMOVIL')
    }
  };

  


export default {getAutomoviles, getAutomovilesFiltrados, postAutomoviles, putAutomovil,  deleteAutomoviles, getAutomovilById}