import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from "react-router-dom";
import equiposServices from '../../services/equiposServices.js';
import Menu from '../menu/Menu.jsx';
import './equipo.css';

export const ConsultaEquipo = () => {
    const [equipo, setEquipo] = useState();
    const { register, handleSubmit, formState: {errors}} = useForm();
    const navigate = useNavigate()

    useEffect(() => {
        const loadData = async () => {
            try {
                const equipoData = await equiposServices.getEquipo();
                console.log(equipo)
                setEquipo(equipoData);

            } catch (error) {
                console.error('Error al cargar datos del Equipo:', error);
            }
        };
        loadData();
    }, []);

    const filterSubmit = async (data) => {
        try {
            let filteredEquipo = await equiposServices.getEquipoFiltrados(data.filtro);
            setEquipo(filteredEquipo);
        } catch (error) {
            console.error('Error al filtrar equipo:', error);
        }
    };

    const borrar = async (idEquipo) => {
        try {
          await equiposServices.deleteEquipo(idEquipo);
          equiposServices
              .getEquipo()
              .then((data) => setEquipo(data))
        }
        catch (error){
          alert("Error al borrar:", error)
          console.log("Error al borrar:", error)
        }
      }
    
      const modificar = (idEquipo) => {
        navigate(`/equipo/editar`, {state: {idEquipo: idEquipo}})
      }


    return (
        <>
        <Menu title="Equipo"/>
        <div className='cuerpo'>
            <div className='contenedor'>
            <div className='contenedorFiltro'>
            <form onSubmit={handleSubmit(filterSubmit)} className="mb-3 filtro">
                <div className="form-group">
                    <label className="form-label">Filtro:</label>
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
                    onClick={() => navigate("/equipo/crear")}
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
                                <th scope="col">Sede</th>
                                <th scope="col">Acción</th>                          
                            </tr>
                        </thead>
                        <tbody>
                            {equipo && equipo.map((e, index) => (
                                <tr key={e.index}>
                                    <td>{e.idEquipo}</td>
                                    <td>{e.nombre}</td>
                                    <td>{e.sede}</td>
                                    {<td><button onClick = {() => {modificar(e.idEquipo)}}>Modificar</button> <button onClick = {() => {borrar(e.idEquipo)}}>Borrar</button></td>}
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

