import axios from 'axios'
import { get } from 'react-hook-form';

//GET 
const getContratos = async () => {
  try {
    const resp = await axios.get("http://localhost:3001/contratos");
    return resp.data;
  } catch (error) {
    console.error("Se produjo un error en el GET contrato", error);
    return []; 
  }
};

//GET POR FILTRO: por id 
const getContratosFiltrados = async (filtro) => {

  let url = `http://localhost:3001/contratos?`;

  if (filtro) {

    url += `equipo=${filtro}`;

  }

  const response = await axios.get(url);

  return response.data;

};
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

  // ====================
// PUT - Actualizar Contrato
// ====================
const putContrato = async (contrato) => {
  try {
    // contrato debe tener: idContrato, idPiloto, idEquipo, fechaInicio, fechaFin
    const response = await axios.put(
      `http://localhost:3001/contratos/${contrato.idContrato}`,
      contrato
    );
    return response.data; // Devuelve el contrato actualizado
  } catch (error) {
    console.error("Error al actualizar contrato:", error);
    throw error; // Lanza el error para manejarlo en el componente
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
  try {
    await axios.delete(`http://localhost:3001/contratos/${idContrato}`);
  } catch (error) {
    console.error("ERROR AL ELIMINAR CONTRATO", error);
  }
};

  


export default {getContratos, getContratoFiltrados, postcontrato, 
   putContrato, getContratosFiltrados,
  deleteContrato, getContratolById}