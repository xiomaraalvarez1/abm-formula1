import axios from 'axios'

//GET 
const getContratos = () => {
    try{
        const resp = axios.get(`http://localhost:3001/contratos`)
        return resp.data 
    }
    catch(error){
        console.log('Se produjo un error en el GET contrato')
    }
};

//GET POR FILTRO: por id 
const getContratoFiltrados = async (filtro) => {
    let url = `http://localhost:3001/contratos?`;
  
    if (filtro) {
      url += `idContrato=${(filtro)}`;
    }
    try {
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error("Error al obtener contrato:", error);
    }
  };

// GET BY ID 
const getContratolById = async (idContrato) => {
  const response = await axios.get(`http://localhost:3001/contratos/${idContrato}`)
  return response.data
};

//POST 
const postcontrato = async (reg) => {
    try {
      const response = await axios.post(`http://localhost:3001/contratos`, reg);
      return response; // Devuelve la respuesta completa
    } catch (error) {
      console.error("Error al hacer el post:", error);
      throw error; // Lanza el error para que sea manejado en el componente
    }
  };

//ACTUALIZAR
// const putContratos = async (contrato) => {
//     try{
//         console.log(contrato); // CAMBIARLO SEGUN EL NOMBRE QUE COLOQUEMOS CUANDO HAGAMOS EL COMPONENTE
//         await axios.put(`http://localhost:3001/contratos/${automovil.idautomovil...automovil..}`, contrato, {
//         })
//     }
//     catch(error){
//         console.log('Se produjo un error al ACTUALIZAR', error)
//     }
// }; 

//DELETE 
const deleteContrato = async (idContrato) => {
    try{
        const resp = await axios.get(`http://localhost:3001/contrato/${idContrato}`)
        if (resp){
        await axios.delete(`http://localhost:3001/contratos/${idContrato}`)}
    }
    catch(error){
        console.log('ERROR AL ELIMINAR LOS DATOS DEL CONTRATOS')
    }
  };
  


export default {getContratos, getContratoFiltrados, postcontrato, 
  // putContratos, 
  deleteContrato, getContratolById}