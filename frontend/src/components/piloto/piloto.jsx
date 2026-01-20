import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import pilotoServices from '../../services/pilotoServices.js';
import Menu from '../menu/Menu.jsx';
import './piloto.css';
import { useNavigate } from "react-router-dom";

export const ConsultaPiloto = () => {
    const [pilotos, setPilotos] = useState([]);
    const { register, handleSubmit, formState: {errors}} = useForm();
    const navigate = useNavigate()

    useEffect(() => {
        const loadData = async () => {
            try {
                const pilotosData = await pilotoServices.getPilotos();
                setPilotos(pilotosData);

            } catch (error) {
                console.error('Error al cargar datos:', error);
            }
        };
        loadData();
    }, []);

    const filterSubmit = async (data) => {
        try {
            let filteredPilotos = await pilotoServices.getPilotosFiltrados(data.filtro);
            setPilotos(filteredPilotos);
        } catch (error) {
            console.error('Error al filtrar Pilotos:', error);
        }
    };

    const borrar = async (idPiloto) => {
        try {
          await pilotoServices.deletePilotos(idPiloto);
          pilotoServices
              .getPilotos()
              .then((data) => setPilotos(data))
        }
        catch (error){
          alert("Error al borrar:", error)
          console.log("Error al borrar:", error)
        }
      }
    
      const modificar = (idPiloto) => {
        navigate(`/piloto/editar`, {state: {idPiloto: idPiloto}})
      }

      const registrar = () => {
        navigate(`/piloto/crear`)
      }
    
    return (
        <>
        <Menu title="Piloto"/>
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
                    <label className="form-label">Filtro:</label>
                    <input type="text" className="form-control" {...register('filtro', {
                        required: "Filtrar por Nombre", 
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
                                <th scope="col">Nombre</th>
                                <th scope="col">Apellido</th>
                                <th scope="col">Nacionalidad</th>
                                <th scope="col">Fecha de Nacimiento</th>
                                <th scope="col">Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pilotos && pilotos.map((e) => (
                                <tr key={e.idPiloto}>
                                    <th className="align-middle">{e.idPiloto}</th>
                                    <td className="align-middle">{e.nombre}</td>
                                    <td className="align-middle">{e.apellido}</td>
                                    <td className="align-middle">{e.nacionalidad}</td>
                                    <td className="align-middle">{e.fechaNacimiento?.slice(0, 10)}</td>
                                    <td className='align-middle'>
                                        <div className='botonesMB'>
                                        <button className="btn btn-outline-secondary" onClick = {() => {modificar(e.idPiloto)}}>Modificar</button>
                                        <div className="tooltip-custom">
                                            <button className="btn btn-outline-secondary basura" onClick = {() => {borrar(e.idPiloto)}}>🗑️</button>
                                            <span class="tooltip-text">Borrar</span>
                                        </div>
                                        </div></td>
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