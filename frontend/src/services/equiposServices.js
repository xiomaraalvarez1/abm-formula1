import axios from 'axios'

//GET 
const getEquipo = async () => {
    try{
        const resp = await axios.get(`http://localhost:3001/equipo`)
        return resp.data 
    }
    catch(error){
        console.log('Se produjo un error en el GET equipo')
    }
};

//GET POR FILTRO: por nombre
const getEquipoFiltrados = async (filtro) => {
    let url = `http://localhost:3001/equipo?`;
  
    if (filtro) {
      url += `nombre=${(filtro)}`;
    }
    try {
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error("Error al obtener Equipo:", error);
    }
  };

// GET BY ID 
const getEquipolById = async (idEquipo) => {
  const response = await axios.get(`http://localhost:3001/equipo/${idEquipo}`)
  return response.data
};
  
//POST 
const postEquipo = async (reg) => {
    try {
      const response = await axios.post(`http://localhost:3001/equipo`, reg);
      return response; // Devuelve la respuesta completa
    } catch (error) {
      console.error("Error al hacer el post:", error);
      throw error; // Lanza el error para que sea manejado en el componente
    }
  };

//ACTUALIZAR
 const putEquipo = async (equipo) => {
     try{
         console.log(equipo); 
         await axios.put(`http://localhost:3001/equipo/${equipo.idEquipo}`, equipo, {
         })
     }
     catch(error){
         console.log('Se produjo un error al ACTUALIZAR EQUIPO', error)
     }
 }; 


//DELETE 
const deleteEquipo = async (idEquipo) => {
    try{
        const resp = await axios.get(`http://localhost:3001/equipo/${idEquipo}`)
        if (resp){
        await axios.delete(`http://localhost:3001/equipo/${idEquipo}`)}
    }
    catch(error){
        console.log('ERROR AL ELIMINAR LOS DATOS DEL equipo')
    }
  };
  

export default {getEquipo, getEquipoFiltrados, putEquipo, deleteEquipo, postEquipo, getEquipolById}