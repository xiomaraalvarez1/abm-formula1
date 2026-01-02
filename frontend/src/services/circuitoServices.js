import axios from 'axios'

//GET 
const getCircuitos = async () => {
    try{
        const resp = await axios.get(`http://localhost:3001/circuitos`)
        return resp.data 
    }
    catch(error){
        console.log('Se produjo un error en el GET CIRCUITOS')
    }
};

//GET POR FILTRO: por nombre 
const getCircuitosFiltrados = async (filtro) => {
    let url = `http://localhost:3001/circuitos?`;
  
    if (filtro) {
      url += `nombre=${(filtro)}`;
    }
    try {
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error("Error al obtener Circuitos:", error);
    }
  };

// GET BY ID 
const getCircuitoslById = async (idcircuitos) => {
  const response = await axios.get(`http://localhost:3001/circuitos/${idcircuitos}`)
  return response.data
};

//POST 
const postCircuitos = async (reg) => {
    try {
      const response = await axios.post(`http://localhost:3001/circuitos`, reg);
      return response; // Devuelve la respuesta completa
    } catch (error) {
      console.error("Error al hacer el post:", error);
      throw error; // Lanza el error para que sea manejado en el componente
    }
  };

//ACTUALIZAR
 const putCircuitos = async (circuitos) => {
    console.log(circuitos) 
    console.log(circuitos.idCircuito)
     try{
         await axios.put(`http://localhost:3001/circuitos/${circuitos.idCircuito}`, circuitos)
     }
     catch(error){
         console.log('Se produjo un error al ACTUALIZAR CIRCUITO', error)
     }
 }; 

//DELETE 
const deleteCircuitos = async (idcircuitos) => {
    try{
        const resp = await axios.get(`http://localhost:3001/circuitos/${idcircuitos}`)
        if (resp){
        await axios.delete(`http://localhost:3001/circuitos/${idcircuitos}`)}
    }
    catch(error){
        console.log('ERROR AL ELIMINAR LOS DATOS DEL circuitos')
    }
  };


  
export default {getCircuitos, getCircuitosFiltrados, postCircuitos, putCircuitos, 
  deleteCircuitos, getCircuitoslById}