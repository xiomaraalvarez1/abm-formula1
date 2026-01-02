import axios from 'axios'

//GET 
const getGranPremios = async () => {
    try{
        const resp = await axios.get(`http://localhost:3001/granPremios`)
        return resp.data 
    }
    catch(error){
        console.log('Se produjo un error en el GET GranPremios')
    }
};

//GET POR FILTRO: por nombre 
const getGranPremiosFiltrados = async (filtro) => {
    let url = `http://localhost:3001/granPremios?`;
  
    if (filtro) {
      url += `nombre=${(filtro)}`;
    }
    try {
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error("Error al obtener GranPremios:", error);
    }
  };

// GET BY ID 
const getGranPremioById = async (idGP) => {
  const response = await axios.get(`http://localhost:3001/granPremios/${idGP}`)
  return response.data
};

//POST 
const postGranPremios = async (reg) => {
    try {
      const response = await axios.post(`http://localhost:3001/granPremios`, reg);
      return response; // Devuelve la respuesta completa
    } catch (error) {
      console.error("Error al hacer el post:", error);
      throw error; // Lanza el error para que sea manejado en el componente
    }
  };


//ACTUALIZAR  
const putGranPremios = async (granPremios) => {
      try{
          console.log(granPremios); // CREO QUE ESTA CAMBIADO
          await axios.put(`http://localhost:3001/granPremios/${granPremios.idGP}`, granPremios)
      }
      catch(error){
          console.log('Se produjo un error al ACTUALIZAR', error)
      }
  }; 

//DELETE 
const deleteGranPremios = async (idGranPremios) => {
    try{
        const resp = await axios.get(`http://localhost:3001/granPremios/${idGranPremios}`)
        if (resp){
        await axios.delete(`http://localhost:3001/granPremios/${idGranPremios}`)}
    }
    catch(error){
        console.log('ERROR AL ELIMINAR LOS DATOS DEL GranPremios')
    }
  };
  
export default {getGranPremios, getGranPremiosFiltrados, getGranPremioById, deleteGranPremios, postGranPremios, putGranPremios}