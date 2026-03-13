import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from "react-router-dom";
import circuitoServices from '../../services/circuitoServices';
import Menu from '../menu/Menu.jsx';
import './circuito.css';

export const ConsultaCircuito = () => {
    const [circuito, setCircuito] = useState();
    const { register, handleSubmit, formState: {errors}} = useForm();
    const navigate = useNavigate()

    useEffect(() => {
        const loadData = async () => {
            try {
                const circuitoData = await circuitoServices.getCircuitos();
                setCircuito(circuitoData);

            } catch (error) {
                console.error('Error al cargar datos del Circuito:', error);
            }
        };
        loadData();
    }, []);

    const filterSubmit = async (data) => {
        try {
            let filteredCircuito = await circuitoServices.getCircuitosFiltrados(data.filtro);
            setCircuito(filteredCircuito);
        } catch (error) {
            console.error('Error al filtrar circuito:', error);
        }
    };

    const borrar = async (idCircuito) => {
        try {
          await circuitoServices.deleteCircuitos(idCircuito);
          circuitoServices
              .getCircuitos()
              .then((data) => setCircuito(data))
        }
        catch (error){
          alert("Error al borrar:", error)
          console.log("Error al borrar:", error)
        }
      }
    
      const modificar = (idCircuito) => {
        navigate(`/circuito/editar`, {state: {idCircuito: idCircuito}})
      }


    return (
        <>
        <Menu title="Circuito"/>
        <div className='cuerpo'>
            <div className='contenedor'>
            <div className='contenedorFiltro'>
                
            <form onSubmit={handleSubmit(filterSubmit)} className="mb-3 filtro">
                <div className="form-group">  
                    <label className="form-label">Buscar Circuito:</label>
                    <input type="text" className="form-control" {...register('filtro', {
                        required: "Filtar por Nombre", 
                        validate: {
                            isString: (value) => typeof value === 'string' || 'El filtro debe ser una cadena'
                          }
                    })} />
                    {errors.filtro && <span className="text-danger">{errors.filtro.message}</span>}
                </div>
                <div className="d-flex justify-content-between">
                    <button type="submit" className="btn btn-secondary me-3 botonFiltro">
                    Filtrar
                    </button>

                    <button
                    className="btn btn-danger"
                    onClick={() => navigate("/circuito/crear")}
                    >
                    Nuevo Registro
                    </button>
                </div>

            
            </form>
            </div>
            <div className="m-3">
                <hr />
                <main className="container mt-3">
                    <table className="table table-bordered">
                        <thead className="table-secondary">
                            <tr>
                                <th scope="col">#</th>
                                <th scope="col">Nombre</th>
                                <th scope="col">Ubicacion</th>
                                <th scope="col">Longitud</th>      
                                <th scope="col">Acción</th>                          
                            </tr>
                        </thead>
                        <tbody>
                            {circuito && circuito.map((e, index) => (
                                <tr key={e.index}>
                                    <td>{e.idCircuito}</td>
                                    <td>{e.nombre}</td>
                                    <td>{e.ubicacion}</td>
                                    <td>{e.longitud} km </td>
                                    {<td><button onClick = {() => {modificar(e.idCircuito)}}>Modificar</button> <button onClick = {() => {borrar(e.idCircuito)}}>Borrar</button></td>}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </main>
            </div>
        </div>
        </div>
        </>
        );
};

