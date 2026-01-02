import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import automovilesServices from '../../services/automovilesServices.js';
import equiposServices from '../../services/equiposServices.js';
import Menu from '../menu/Menu.jsx';
import './automovil.css';

export const RegistroAutomovil = () => {
  const { register, handleSubmit, formState: { errors }} = useForm();
  const navigate = useNavigate();
  const [equipos, setEquipos] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const getEquipos = async () => {
      try {
        const response = await equiposServices.getEquipo();
        setEquipos(response);

      } catch (error) {
        console.error('Error Get equipos:', error);
        setErrorMessage('Error al obtener los equipos');
      }
    };
    getEquipos();
  }, []);



  const volver = () => {
    navigate(`/automoviles`)
  }

  const onSubmit = async (data) => {
    const automovil = {
        modelo: data.modelo,
        idEquipo: data.equipo,
        anio: data.anio,
    };

    try {
      const response = await automovilesServices.postAutomoviles(automovil);
      if (response.data && !response.data.error) {
        navigate('/automoviles');
      } else {
        setErrorMessage(response.data.error || 'Error al crear Automovil ');
      }
     } catch (error) {
       console.error('Error al crear Automovil:', error);
       setErrorMessage('Error al crear Automovil');
     }
  };

  const esStringValido = (value) => {
    return isNaN(Number(value));
  }

  return (
    <>
      <Menu title="Automoviles"/>
        <div className="container mt-4">
          <div className="card" style={{ margin: '0 auto', maxWidth: '625px' }}>
          <div className="tituloRegistrar"><div className='tituloR'><h3>REGISTRO</h3></div></div>
            <form className="row g-3 needs-validation justify-content-center formulario" style={{ margin: '0 auto', maxWidth: '600px' }} noValidate onSubmit={handleSubmit(onSubmit)}>
              <div className="col-12">
                <label htmlFor="modelo" className="form-label text-start w-100">Modelo:</label>
                <input type="text" className={`form-control ${errors.modelo ? 'is-invalid' : ''}`} {...register('modelo', { 
                    required: 'Este campo es obligatorio',
                     validate: value => esStringValido(value) || 'No se permite un modelo solo con números '
                 })} />
                {errors.modelo && <div className="invalid-feedback">{errors.modelo.message}</div>}
              </div>
              
              <div className="col-12">
                <label htmlFor="equipo" className="form-label text-start w-100">Equipo:</label>
                <select className={`form-control ${errors.equipo ? 'is-invalid' : ''}`} {...register('equipo', { required: 'Este campo es obligatorio' })}>
                  <option value="">Selecciona un equipo</option>
                  {equipos.map((equipo) => (
                    <option key={equipo.idEquipo} value={equipo.idEquipo}>{equipo.nombre}</option>
                  ))}
                </select>
                {errors.equipo && <div className="invalid-feedback">Campo requerido</div>}
              </div>
              
              <div className="col-12">
                <label htmlFor="anio" className="form-label text-start w-100">Año:</label>
                <input
                type="text"
                className={`form-control ${errors.anio ? 'is-invalid' : ''}`}
                {...register('anio', {
                    required: 'Este campo es obligatorio',
                    pattern: {
                    value: /^[0-9]{4}$/,
                    message: 'Ingrese un año válido de 4 dígitos'
                    },
                    validate: value => value >= 1900 && value <= new Date().getFullYear() || 'Ingrese un año entre 1900 y el año actual'
                })}
                />
                {errors.anio && <div className="invalid-feedback">{errors.anio.message}</div>}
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