import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import temporadasServices from '../../services/temporadasServices.js';
import Menu from '../menu/Menu.jsx';
import './temporada.css';

export const RegistroTemporada = () => {
  const { register, handleSubmit, formState: { errors }} = useForm();
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [years, setYears] = useState([]);

  const volver = () => {
    navigate(`/temporadas`)
  }

  const onSubmit = async (data) => {
    const temporada = {
        idTemporada: data.idTemporada,
        anio: data.anio
    };

    try {
      const response = await temporadasServices.postTemporadas(temporada);
      if (response.data && !response.data.error) {
        navigate('/temporadas');
      } else {
        setErrorMessage(response.data.error || 'Error al crear temporada');
      }
     } catch (error) {
       console.error('Error al crear temporada:', error);
       setErrorMessage('Error al crear temporada');
     }
  };

  const traerAñosTemporadas = async () => {
    try {
      const temp = await temporadasServices.getTemporadas();
      const anioss = temp.map(temporada => temporada.anio);
      return anioss;
    } catch (error) {
      console.error('Error fetching temporadas:', error);
      return [];
    }
  };

  useEffect(() => {
    const fetchYears = async () => {
      const yearsFromDb = await traerAñosTemporadas();
      setYears(yearsFromDb);
    };

    fetchYears();
  }, []);

  const validateYearAsync = async (year) => {
    setIsChecking(true);
    if (years.includes(parseInt(year))) {
      setIsChecking(false);
      return 'El año ya existe en la base de datos';
    }
    setIsChecking(false);
    return true;
  };

  return (
    <>
      <Menu title="Temporadas"/>
        <div className="container mt-4">
          <div className="card" style={{ margin: '0 auto', maxWidth: '625px' }}>
          <div className="tituloRegistrar"><div className='tituloR'><h3>REGISTRO</h3></div></div>
            <form className="row g-3 needs-validation justify-content-center formulario" style={{ margin: '0 auto', maxWidth: '600px' }} noValidate onSubmit={handleSubmit(onSubmit)}>
              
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
                    validate: {
                      range: value => (value >= 1950 && value <= new Date().getFullYear()) || 'Ingrese un año entre 1950 y el año actual',
                      unique: validateYearAsync
                    }
                })}
                />
                {errors.anio && <div className="invalid-feedback">{errors.anio.message}</div>}
                {isChecking && <div className="spinner-border text-primary" role="status"><span className="visually-hidden">Checking...</span></div>}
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
