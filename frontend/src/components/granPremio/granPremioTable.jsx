import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import granPremioServices from '../../services/granPremioServices';
import temporadasServices from '../../services/temporadasServices';
import circuitoServices from '../../services/circuitoServices';
import Menu from '../menu/Menu.jsx';
import './granPremio.css';
import { useNavigate } from "react-router-dom";

export const ConsultaGranPremios = () => {
    const [granPremios, setGranPremios] = useState([]);
    const { register, handleSubmit, formState: {errors}} = useForm();
    const navigate = useNavigate()

    useEffect(() => {
        const loadData = async () => {
            try {
                const granPremiosData = await granPremioServices.getGranPremios();
                setGranPremios(granPremiosData);

            } catch (error) {
                console.error('Error al cargar datos:', error);
            }
        };
        loadData();
    }, []);

    const filterSubmit = async (data) => {
        try {
            let filteredGranPremios = await granPremioServices.getGranPremiosFiltrados(data.filtro);
            setGranPremios(filteredGranPremios);
        } catch (error) {
            console.error('Error al filtrar granPremios:', error);
        }
    };

    const borrar = async (idGP) => {
        try {
          await granPremioServices.deleteGranPremios(idGP);
          granPremioServices
              .getGranPremios()
              .then((data) => setGranPremios(data))
        }
        catch (error){
          alert("Error al borrar:", error)
          console.log("Error al borrar:", error)
        }
      }
    
      const modificar = (idGP) => {
        navigate(`/granPremio/editar`, {state: {idGP: idGP}})
      }

      const registrar = () => {
        navigate(`/granPremio/crear`)
      }

      const mostrarFecha = (fecha) => {
        const date = new Date(fecha);  
        const day = String(date.getUTCDate()).padStart(2, '0');
        const month = String(date.getUTCMonth() + 1).padStart(2, '0');
        const year = date.getUTCFullYear();
    
        return `${day}/${month}/${year}`;
    }
    
    return (
        <>
        <Menu title="Gran Premio"/>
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
                        required: "Filtar por Nombre", 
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
                                <th scope="col">Temporada</th>
                                <th scope="col">Circuito</th>
                                <th scope="col">Fecha</th>
                                <th scope="col">Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {granPremios && granPremios.map((e) => (
                                <tr key={e.idGP}>
                                    <th className="align-middle">{e.idGP}</th>
                                    <td className="align-middle">{e.nombre}</td>
                                    <td className="align-middle">{e.temporada.anio}</td>
                                    <td className="align-middle">{e.circuito.nombre}</td>
                                    <td className="align-middle">{mostrarFecha(e.fecha)}</td>
                                    {<td className='align-middle'>
                                        <div className='botonesMB'>
                                        <button className="btn btn-outline-secondary" onClick = {() => {modificar(e.idGP)}}>Modificar</button>
                                        <div className="tooltip-custom">
                                            <button className="btn btn-outline-secondary basura" onClick = {() => {borrar(e.idGP)}}>🗑️</button>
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

