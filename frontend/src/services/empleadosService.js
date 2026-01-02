import axios from 'axios'

//GET 
const getEmpleados = () => {
    try{
        const resp = axios.get(`http://localhost:3001/empleados`)
        return resp.data 
    }
    catch(error){
        console.log('Se produjo un error en el GET empleados')
    }
};

//GET POR FILTRO: nombre
const getEmpleadosFiltrados = async (filtro) => {
    let url = `http://localhost:3001/empleados?`;
  
    if (filtro) {
      url += `nombre=${(filtro)}`;
    }
    try {
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error("Error al obtener empleados:", error);
    }
  };

// GET BY ID 
const getEmpleadosById = async (idEmpleados) => {
  const response = await axios.get(`http://localhost:3001/empleados/${idEmpleados}`)
  return response.data
};

//POST 
const postEmpleados = async (reg) => {
    try {
      const response = await axios.post(`http://localhost:3001/empleados`, reg);
      return response; // Devuelve la respuesta completa
    } catch (error) {
      console.error("Error al hacer el post:", error);
      throw error; // Lanza el error para que sea manejado en el componente
    }
  };

//ACTUALIZAR
// const putEmpleados = async (empleados) => {
//     try{
//         console.log(empleados); // CAMBIARLO SEGUN EL NOMBRE QUE COLOQUEMOS CUANDO HAGAMOS EL COMPONENTE
//         await axios.put(`http://localhost:3001/empleados/${empleados.idempleados...empleados..}`, empleados, {
//         })
//     }
//     catch(error){
//         console.log('Se produjo un error al ACTUALIZAR', error)
//     }
// }; 

//DELETE 
const deleteEmpleados = async (idEmpleados) => {
    try{
        const resp = await axios.get(`http://localhost:3001/empleados/${idEmpleados}`)
        if (resp){
        await axios.delete(`http://localhost:3001/empleados/${idEmpleados}`)}
    }
    catch(error){
        console.log('ERROR AL ELIMINAR LOS DATOS DEL empleados')
    }
  };
 

export default {getEmpleados, getEmpleadosFiltrados, 
  //putEmpleados,  
  deleteEmpleados, postEmpleados, getEmpleadosById}