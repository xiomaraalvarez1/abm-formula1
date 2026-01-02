import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useSearchParams, useLocation } from "react-router-dom";
import automovilesServices from "../../services/automovilesServices.js";
import equiposServices from "../../services/equiposServices.js";
import Menu from '../menu/Menu.jsx';
import './automovil.css';

export const ActualizarAutomovil = () => {
  const {} = useSearchParams();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const [automovil, setAutomovil] = useState();
  const { state } = useLocation();
  const [equipos, setEquipos] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
 
  useEffect(() => {
    console.log(state.idAutomovil)
    automovilesServices.getAutomovilById(state.idAutomovil).then((data) => setAutomovil(data))
  }, [])
  
  const volver = () => {
    navigate(`/automoviles`)
  }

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


  
  const onSubmit = async (data) => {
    const automovil = {
        idAutomovil: state.idAutomovil,  
        modelo: data.modelo,
      //idTemporada: parseInt(data.idTemporada), // Esto son desplegables
        idEquipo: data.idEquipo, // Esto son desplegables
        anio: data.anio,
    }
    try{
        await automovilesServices.putAutomovil(automovil)
        navigate('/automoviles')
    } 
    catch(error){
        console.log("Error al Actualizar Automovil", error)
    }
  };


  const esStringValido = (value) => {
    return isNaN(Number(value));
  }

  return (
    <>
    <Menu title="Automoviles"/>
    <div className="m-4">
    <div className="card formMod" style={{ margin: '0 auto', maxWidth: '625px' }}>
    <div className="tituloRegistrar"><div className='tituloR'><h3>MODIFICAR</h3></div></div>
      {automovil && (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="col-12 campoM">
            <label htmlFor="modelo" className="form-label text-start w-100">Modelo:</label>
            <input type="text" className={`form-control ${errors.modelo ? 'is-invalid' : ''}`} {...register("modelo", { 
              value: automovil.modelo,
              required: 'Este campo es obligatorio',
              validate: value => esStringValido(value) || 'No se permite un modelo solo con números ' 
              })} />
              {errors.modelo && <div className="invalid-feedback">{errors.modelo.message}</div>}
          </div>

          <div className="col-12 campoM">
            <label htmlFor="equipo" className="text-start w-100">Equipo:</label>
            <select className={`form-control ${errors.equipo ? 'is-invalid' : ''}`} {...register('idEquipo', { value: automovil.idEquipo })}>
              {equipos.map((equipo) => (
                <option key={equipo.idEquipo} value={equipo.idEquipo} selected={automovil.idEquipo === equipo.idEquipo}>{equipo.nombre}</option>
              ))}
            </select>
          </div>

          <div className="col-12 campoM">
            <label htmlFor="anio" className="text-start w-100">Año:</label>
            <input type="text" 
            className={`form-control ${errors.anio ? 'is-invalid' : ''}`}
            {...register('anio', { 
                value: automovil.anio,
                required: 'Este campo es obligatorio',
                pattern: {
                value: /^[0-9]{4}$/,
                message: 'Ingrese un año válido de 4 dígitos'
                },
                validate: value => value >= 1900 && value <= new Date().getFullYear() || 'Ingrese un año entre 1900 y el año actual' })} />
                {errors.anio && <div className="invalid-feedback">{errors.anio.message}</div>}
          </div>
                <div className="row botonesRV">
                <div className="col-6">
                <button className="btn btn-outline-secondary" type="submit">Registrar</button>
                </div>
                <div className="col-6">
                <button className="btn btn-outline-secondary" onClick={() => {volver()}}>
                    Volver
                </button>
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
      )}
    </div>
    </div>
    </>
  );
};
