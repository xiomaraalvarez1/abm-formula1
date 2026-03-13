import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import automovilesServices from '../../services/automovilesServices.js';
import Menu from '../menu/Menu.jsx';
import './automovil.css';
import { useNavigate } from "react-router-dom";

export const ConsultaAutomoviles = () => {
    const [automoviles, setAutomoviles] = useState([]);
    const { register, handleSubmit, formState: {errors}} = useForm();
    const navigate = useNavigate()

    useEffect(() => {
        const loadData = async () => {
            try {
                const automovilesData = await automovilesServices.getAutomoviles();
                setAutomoviles(automovilesData);

            } catch (error) {
                console.error('Error al cargar datos:', error);
            }
        };
        loadData();
    }, []);

    const filterSubmit = async (data) => {
        try {
            let filteredAutomoviles = await automovilesServices.getAutomovilesFiltrados(data.filtro);
            setAutomoviles(filteredAutomoviles);
        } catch (error) {
            console.error('Error al filtrar Automoviles:', error);
        }
    };

    const borrar = async (idAutomovil) => {
        try {
          await automovilesServices.deleteAutomoviles(idAutomovil);
          automovilesServices
              .getAutomoviles()
              .then((data) => setAutomoviles(data))
        }
        catch (error){
          alert("Error al borrar:", error)
          console.log("Error al borrar:", error)
        }
      }
    
      const modificar = (idAutomovil) => {
        navigate(`/automoviles/editar`, {state: {idAutomovil: idAutomovil}})
      }

      const registrar = () => {
        navigate(`/automoviles/crear`)
      }
    
    return (
        <>
        <Menu title="Automoviles"/>
        <div className='cuerpo'>
            <div className='contenedor'>
                <div class="container botonesRegistrar">
                    <div class="d-flex justify-content-between align-items-center">
                        <h4>Listado</h4>
                        <button type="button" class="btn btn-danger" onClick={() => {registrar()}}>Nuevo Registro</button>
                    </div>
                </div>
            <div className='contenedorFiltro'>
            <form onSubmit={handleSubmit(filterSubmit)} className="mb-3 filtro">
                <div className="form-group">
                    <label className="form-label">Buscar por Modelo:</label>
                    <input type="text" className="form-control" {...register('filtro', {
                        required: "Filtar por Modelo", 
                        validate: {
                            isString: (value) => typeof value === 'string' || 'El filtro debe ser una cadena'
                          }
                    })} />
                    {errors.filtro && <span className="text-danger">{errors.filtro.message}</span>}
                </div>
                <button type="submit" className="btn btn-secondary botonFiltro">
                    Filtrar
                </button>
            </form>
            </div>
            <div className="m-3">
                <hr />
                <main className="container mt-3">
                    <table className="table table-striped">
                        <thead className="table-secondary">
                            <tr>
                                <th scope="col">#</th>
                                <th scope="col">Modelo</th>
                                <th scope="col">Equipo</th>
                                <th scope="col">Año</th>
                                <th scope="col">Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {automoviles && automoviles.map((e) => (
                                <tr key={e.idGP}>
                                    <th className="align-middle">{e.idAutomovil}</th>
                                    <td className="align-middle">{e.modelo}</td>
                                    <td className="align-middle">{e.equipo.nombre}</td>
                                    <td className="align-middle">{e.anio}</td>
                                    {<td className='align-middle'>
                                        <div className='botonesMB'>
                                        <button className="btn btn-outline-secondary" onClick = {() => {modificar(e.idAutomovil)}}>Modificar</button>
                                        <div className="tooltip-custom">
                                            <button className="btn btn-outline-secondary basura" onClick = {() => {borrar(e.idAutomovil)}}>🗑️</button>
                                            <span class="tooltip-text">Borrar</span>
                                        </div>
                                        </div></td>}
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

