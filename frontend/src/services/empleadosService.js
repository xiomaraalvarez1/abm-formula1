import axios from 'axios'

//GET 
const getEmpleados = async () => {
    try{
        const resp = await axios.get(`http://localhost:3001/empleados`)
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
const getRoles = async () => {
  const response = await axios.get("http://localhost:3001/roles")
  return response.data
}

const putEmpleados = async (empleado) => {

  await axios.put(
    `http://localhost:3001/empleados/${empleado.idEmpleado}`,
    empleado
  )

}

const getEquipos = async () => {
  const response = await axios.get("http://localhost:3001/equipo")
  return response.data
}

//DELETE 
const deleteEmpleados = async (idEmpleados) => {
    try{
        await axios.delete(`http://localhost:3001/empleados/${idEmpleados}`)
    }
    catch(error){
        console.log('ERROR AL ELIMINAR LOS DATOS DEL empleados')
    }
};
 


export default {getEmpleados, getEmpleadosFiltrados, 
  putEmpleados,  getRoles, getEquipos,
  deleteEmpleados, postEmpleados, getEmpleadosById}