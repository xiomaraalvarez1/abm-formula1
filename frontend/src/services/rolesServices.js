import axios from 'axios'

//GET 
const getRoles = () => {
    try{
        const resp = axios.get(`http://localhost:3001/roles`)
        return resp.data 
    }
    catch(error){
        console.log('Se produjo un error en el GET ROLES')
    }
};

//GET POR FILTRO 
const getRolesFiltrados = async (filtro) => {
    let url = `http://localhost:3001/roles?`;
  
    if (filtro) {
      url += `nombre=${(filtro)}`;
    }
    try {
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error("Error al obtener roles:", error);
    }
  };
  
//POST 
const postRoles = async (reg) => {
    try {
      const response = await axios.post(`http://localhost:3001/roles`, reg);
      return response; // Devuelve la respuesta completa
    } catch (error) {
      console.error("Error al hacer el post:", error);
      throw error; // Lanza el error para que sea manejado en el componente
    }
  };

//ACTUALIZAR
// const putRoles = async (rol) => {
//     try{
//         console.log(rol); // CAMBIARLO SEGUN EL NOMBRE QUE COLOQUEMOS CUANDO HAGAMOS EL COMPONENTE
//         await axios.put(`http://localhost:3001/roles/${rol.idrol...rol..}`, rol, {
//         })
//     }
//     catch(error){
//         console.log('Se produjo un error al ACTUALIZAR', error)
//     }
// }; 

//DELETE 
const deleteRoles = async (idRol) => {
    try{
        const resp = await axios.get(`http://localhost:3001/roles/${idRol}`)
        if (resp){
        await axios.delete(`http://localhost:3001/roles/${idRol}`)}
    }
    catch(error){
        console.log('ERROR AL ELIMINAR LOS DATOS DEL ROL')
    }
  };
  
// GET BY ID 
const getRoleslById = async (idRol) => {
  const response = await axios.get(`http://localhost:3001/roles/${idRol}`)
  return response.data
};

export default {getRoles, getRolesFiltrados, postRoles, 
  //putRoles, 
  deleteRoles, getRoleslById }