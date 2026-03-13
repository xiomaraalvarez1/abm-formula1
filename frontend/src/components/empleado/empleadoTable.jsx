import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from "react-router-dom";
import empleadosService from '../../services/empleadosService';
import Menu from '../menu/Menu.jsx';
import './empleado.css';

export const ConsultaEmpleado = () => {

    const [empleados, setEmpleados] = useState();
    const { register, handleSubmit, formState: {errors}} = useForm();
    const navigate = useNavigate()

    useEffect(() => {
        const loadData = async () => {
            try {
                const empleadosData = await empleadosService.getEmpleados();
                setEmpleados(empleadosData);
            } catch (error) {
                console.error('Error al cargar empleados:', error);
            }
        };
        loadData();
    }, []);

    const filterSubmit = async (data) => {
        try {
            let filteredEmpleados = await empleadosService.getEmpleadosFiltrados(data.filtro);
            setEmpleados(filteredEmpleados);
        } catch (error) {
            console.error('Error al filtrar empleados:', error);
        }
    };

    const borrar = async (idEmpleado) => {
        try {
            await empleadosService.deleteEmpleados(idEmpleado);
            empleadosService
                .getEmpleados()
                .then((data) => setEmpleados(data))
        }
        catch (error){
            alert("Error al borrar:", error)
            console.log("Error al borrar:", error)
        }
    }

    const modificar = (idEmpleado) => {
        navigate(`/empleado/editar`, {state: {idEmpleado: idEmpleado}})
    }

    return (
        <>
        <Menu title="Empleado"/>
        <div className='cuerpo'>
            <div className='contenedor'>

            <div className='contenedorFiltro'>
            <form onSubmit={handleSubmit(filterSubmit)} className="mb-3 filtro">

                <div className="form-group">
                    <label className="form-label">Buscador por Nombre:</label>
                    <input 
                        type="text" 
                        className="form-control" 
                        {...register('filtro', {
                            required: "Filtrar por nombre",
                            validate: {
                                isString: (value) => typeof value === 'string' || 'El filtro debe ser una cadena'
                            }
                        })} 
                    />
                    {errors.filtro && <span className="text-danger">{errors.filtro.message}</span>}
                </div>

                <div className="d-flex justify-content-between mt-2">

                    <button type="submit" className="btn btn-secondary botonFiltro">
                        Filtrar
                    </button>

                    <button
                        className="btn btn-danger"
                        onClick={() => navigate("/empleado/crear")}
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
                                <th>#</th>
                                <th>Equipo</th>
                                <th>Nombre</th>
                                <th>Apellido</th>
                                <th>Nacionalidad</th>
                                <th>Fecha Nacimiento</th>
                                <th>Rol</th>
                                <th>Acción</th>
                            </tr>
                        </thead>

                        <tbody>
                        {empleados && empleados.map((e) => (
                            <tr key={e.idEmpleado}>
                                <td>{e.idEmpleado}</td>
                                <td>{e.equipo?.nombre}</td>
                                <td>{e.nombre}</td>
                                <td>{e.apellido}</td>
                                <td>{e.nacionalidad}</td>
                                <td>{e.fechaNacimiento.substring(0,10)}</td>
                                <td>{e.rol?.nombre}</td>

                                <td>
                                    <button onClick={() => modificar(e.idEmpleado)}>Modificar</button>
                                    <button onClick={() => borrar(e.idEmpleado)}>Borrar</button>
                                </td>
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