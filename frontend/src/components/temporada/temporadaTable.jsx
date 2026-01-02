import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from "react-router-dom";
import temporadasServices from '../../services/temporadasServices.js';
import Menu from '../menu/Menu.jsx';
import './temporada.css';

export const ConsultaTemporada = () => {
    const [temporada, setTemporada] = useState();
    const { register, handleSubmit, formState: {errors}} = useForm();
    const navigate = useNavigate()

    useEffect(() => {
        const loadData = async () => {
            try {
                const temporadaData = await temporadasServices.getTemporadas();
                setTemporada(temporadaData);

            } catch (error) {
                console.error('Error al cargar datos de Temporadas:', error);
            }
        };
        loadData();
    }, []);

    const filterSubmit = async (data) => {
        try {
            let filteredTemporada = await temporadasServices.getTemporadasFiltradas(data.filtro);
            setTemporada(filteredTemporada);
        } catch (error) {
            console.error('Error al filtrar Temporada:', error);
        }
    };

    const borrar = async (idTemporada) => {
        try {
          await temporadasServices.deleteTemporadas(idTemporada);
          temporadasServices
              .getTemporadas()
              .then((data) => setTemporada(data))
        }
        catch (error){
          alert("Error al borrar:", error)
          console.log("Error al borrar:", error)
        }
      }
    
      const modificar = (idTemporada) => {
        navigate(`/temporadas/editar`, {state: {idTemporada: idTemporada}})
      }

      const registrar = () => {
        navigate(`/temporadas/crear`)
      }



      const esNumero = (valor) => {
        return !isNaN(valor);
      };
      


    return (
        <>
        <Menu title="Temporadas"/>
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
                    <label className="form-label">Filtrar por Año:</label>
                    <input type="text" className="form-control" {...register('filtro', {
                        validate: value => esNumero(value) || 'Solo se permite numeros'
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
                    <table className="table table-bordered">
                        <thead className="table-secondary">
                            <tr>
                                <th scope="col">#</th>
                                <th scope="col">Año</th>
                                <th scope="col">Acción</th>                          
                            </tr>
                        </thead>
                        <tbody>
                            {temporada && temporada.map((e) => (
                                <tr key={e.index}>
                                    <th className="align-middle">{e.idTemporada}</th>
                                    <td className="align-middle">{e.anio}</td>
                                    {<td className='align-middle'>
                                        <div className='botonesMB'>
                                        <button className="btn btn-outline-secondary" onClick = {() => {modificar(e.idTemporada)}}>Modificar</button>
                                        <div className="tooltip-custom">
                                            <button className="btn btn-outline-secondary basura" onClick = {() => {borrar(e.idTemporada)}}>🗑️</button>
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
