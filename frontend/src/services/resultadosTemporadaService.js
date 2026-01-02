import axios from 'axios'

//GET 
const getResultadosTemporada = () => {
    try{
        const resp = axios.get(`http://localhost:3001/resultadosTemporada`)
        return resp.data 
    }
    catch(error){
        console.log('Se produjo un error en el GET ROLES')
    }
};

//GET POR FILTRO 
const getResultadosTemporadaFiltrados = async (filtro) => {
    let url = `http://localhost:3001/resultadosTemporada?`;
  
    if (filtro) {
      url += `IdPiloto=${(filtro)}`;
    }
    try {
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error("Error al obtener resultados temporada:", error);
    }
  };
  
//POST 
const postResultadosTemporada = async (reg) => {
    try {
      const response = await axios.post(`http://localhost:3001/resultadosTemporada`, reg);
      return response; // Devuelve la respuesta completa
    } catch (error) {
      console.error("Error al hacer el post:", error);
      throw error; // Lanza el error para que sea manejado en el componente
    }
  };

//ACTUALIZAR
// const putResultadosTemporada = async (resultados) => {
//     try{
//         console.log(resultados); // CAMBIARLO SEGUN EL NOMBRE QUE COLOQUEMOS CUANDO HAGAMOS EL COMPONENTE
//         await axios.put(`http://localhost:3001/resultadosTemporada/${resultados.idresultados...resultados..}`, resultados, {
//         })
//     }
//     catch(error){
//         console.log('Se produjo un error al ACTUALIZAR', error)
//     }
// }; 

//DELETE 
const deleteResultadosTemporada = async (idResultadoTemporada) => {
    try{
        const resp = await axios.get(`http://localhost:3001/resultadosTemporada/${idResultadoTemporada}`)
        if (resp){
        await axios.delete(`http://localhost:3001/resultadosTemporada/${idResultadoTemporada}`)}
    }
    catch(error){
        console.log('ERROR AL ELIMINAR LOS DATOS DE LOS RESULTADOS TEMPORADA')
    }
  };
 
// GET BY ID 
const getResultadosTemporadalById = async (idResultadosTemporada) => {
  const response = await axios.get(`http://localhost:3001/resultadosTemporada/${idResultadosTemporada}`)
  return response.data
};

export default {getResultadosTemporada, getResultadosTemporada, getResultadosTemporadaFiltrados, postResultadosTemporada, 
  //putResultadosTemporada, 
  deleteResultadosTemporada, getResultadosTemporadalById }