import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import granPremioServices from '../../services/granPremioServices';
import circuitoServices from '../../services/circuitoServices';
import temporadasServices from '../../services/temporadasServices';
import Menu from '../menu/Menu.jsx';
import './granPremio.css';

export const RegistroGranPremios = () => {
  const { register, handleSubmit, formState: { errors }} = useForm();
  const navigate = useNavigate();
  const [circuitos, setCircuitos] = useState([]);
  const [temporadas, setTemporadas] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const getCircuitos = async () => {
      try {
        const response = await circuitoServices.getCircuitos();
        setCircuitos(response);

      } catch (error) {
        console.error('Error Get circuito:', error);
        setErrorMessage('Error al obtener los circuitos');
      }
    };
    getCircuitos();
  }, []);

  useEffect(() => {
    const getTemporadas = async () => {
      try {
        const response = await temporadasServices.getTemporadas();
        setTemporadas(response);

      } catch (error) {
        console.error('Error Get Temporada:', error);
        setErrorMessage('Error al obtener los Temporadas');
      }
    };
    getTemporadas();
  }, []);

  const volver = () => {
    navigate(`/granPremio`)
  }

  const onSubmit = async (data) => {
//SI CAMBIAMOS LA BD DEBEMOS CAMBIAR ESTO
    const granPremio = {
      nombre: data.name,
      fecha: data.fecha,
      idTemporada: data.temp,
      idCircuito: data.circuito
    };

    try {
      const response = await granPremioServices.postGranPremios(granPremio);
      if (response.data && !response.data.error) {
        navigate('/');
      } else {
        setErrorMessage(response.data.error || 'Error al crear el Gran Premio');
      }
     } catch (error) {
       console.error('Error al crear Gran Premio:', error);
       setErrorMessage('Error al crear Gran Premio');
     }
  };

  return (
    <>
      <Menu title="Gran Premio"/>
        <div className="container mt-4">
          <div className="card" style={{ margin: '0 auto', maxWidth: '625px' }}>
          <div className="tituloRegistrar"><div className='tituloR'><h3>REGISTRO</h3></div></div>
            <form className="row g-3 needs-validation justify-content-center formulario" style={{ margin: '0 auto', maxWidth: '600px' }} noValidate onSubmit={handleSubmit(onSubmit)}>
              <div className="col-12">
                <label htmlFor="name" className="form-label text-start w-100">Nombre:</label>
                <input type="text" className={`form-control ${errors.name ? 'is-invalid' : ''}`} {...register('name', { required: 'Este campo es obligatorio' })} />
                {errors.name && <div className="invalid-feedback">Campo requerido</div>}
              </div>
              
              <div className="col-12">
                <label htmlFor="fecha" className="form-label text-start w-100">Fecha:</label>
                <input type="date" className={`form-control ${errors.fecha ? 'is-invalid' : ''}`} {...register('fecha', { required: 'Este campo es obligatorio' })} />
                {errors.fecha && <div className="invalid-feedback">Campo requerido</div>}
              </div>
              <div className="col-12">
                <label htmlFor="circuito" className="form-label text-start w-100">Circuito:</label>
                <select className={`form-control ${errors.circuito ? 'is-invalid' : ''}`} {...register('circuito', { required: 'Este campo es obligatorio' })}>
                  <option value="">Selecciona un circuito</option>
                  {circuitos.map((circuito) => (
                    <option key={circuito.idCircuito} value={circuito.idCircuito}>{circuito.nombre}</option>
                  ))}
                </select>
                {errors.circuito && <div className="invalid-feedback">Campo requerido</div>}
              </div>
              <div className="col-12">
                <label htmlFor="temp" className="form-label text-start w-100">Temporada:</label>
                <select className={`form-control ${errors.temp ? 'is-invalid' : ''}`} {...register('temp', { required: 'Este campo es obligatorio' })}>
                  <option value="">Selecciona una Temporada</option>
                  {temporadas.map((temporada) => (
                    <option key={temporada.idTemporada} value={temporada.idTemporada}>{temporada.anio}</option>
                  ))}
                </select>
                {errors.temp && <div className="invalid-feedback">Campo requerido</div>}
              </div>
              <div className="col-12 text-center">  
                <div className="row">
                <div className="col-6">
                <button className="btn btn-outline-secondary" type="submit">Registrar</button>
                </div>
                <div className="col-6">
                <button className="btn btn-outline-secondary" onClick={() => {volver()}}>
                    Volver
                </button>
                </div>
            </div>
            </div>
       
              {errorMessage && (
                <div className="col-12 mt-3">
                  <div className="alert alert-danger" role="alert">
                    {errorMessage}
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
    </>
  );
};