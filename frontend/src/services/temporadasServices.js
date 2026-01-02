import axios from 'axios'

//GET 
const getTemporadas = async () => {
    try{
        const resp = await axios.get(`http://localhost:3001/temporadas`)
        return resp.data 
    }
    catch(error){
        console.log('Se produjo un error en el GET TEMPORADAS')
    }
};

//GET POR FILTRO 
const getTemporadasFiltradas = async (filtro) => {
  console.log(filtro)
    let url = `http://localhost:3001/temporadas?`;
  console.log(url)
    if (filtro) {
      url += `anio=${(filtro)}`;
      console.log(url)
    }
    try {
      const response = await axios.get(url);
      console.log(response)
      return response.data;
    } catch (error) {
      console.error("Error al obtener temporadas:", error);
    }
  };
  
//POST 
const postTemporadas = async (reg) => {
    try {
      const response = await axios.post(`http://localhost:3001/temporadas`, reg);
      return response; // Devuelve la respuesta completa
    } catch (error) {
      console.error("Error al hacer el post:", error);
      throw error; // Lanza el error para que sea manejado en el componente
    }
  };

//ACTUALIZAR
 const putTemporadas = async (temporada) => {
     try{
         await axios.put(`http://localhost:3001/temporadas/${temporada.idTemporada}`, temporada, {
         })
     }
     catch(error){
         console.log('Se produjo un error al ACTUALIZAR', error)
     }
 }; 

//DELETE 
const deleteTemporadas = async (idTemporada) => {
    try{
        const resp = await axios.get(`http://localhost:3001/temporadas/${idTemporada}`)
        if (resp){
        await axios.delete(`http://localhost:3001/temporadas/${idTemporada}`)}
    }
    catch(error){
        console.log('ERROR AL ELIMINAR LOS DATOS DE LA TEMPORADA')
    }
  };

// GET BY ID 
const getTemporadaslById = async (idTemporada) => {
  const response = await axios.get(`http://localhost:3001/temporadas/${idTemporada}`)
  return response.data
};
  
export default { getTemporadas, getTemporadasFiltradas, postTemporadas, putTemporadas, deleteTemporadas, getTemporadaslById }
  