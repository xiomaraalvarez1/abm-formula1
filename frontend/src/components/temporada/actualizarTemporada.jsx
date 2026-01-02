import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useSearchParams, useLocation } from "react-router-dom";
import temporadasServices from "../../services/temporadasServices";
import './temporada.css';
import Menu from "../menu/Menu";

export const ActualizarTemporada = () => {
  const {} = useSearchParams();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const [temporada, setTemporada] = useState();
  const { state } = useLocation();
  const [isChecking, setIsChecking] = useState(false);
  const [years, setYears] = useState([]);
  

  useEffect(() => {
    console.log(state.idTemporada)
    temporadasServices.getTemporadaslById(state.idTemporada).then((data)=> setTemporada(data))
  }, []);


  const volver = () => {
    navigate(`/temporadas`)
  }

  const onSubmit = async (data) => {
    const updatedTemporada= {
        idTemporada: state.idTemporada,
        anio: data.anio
    };
    try {
      await temporadasServices.putTemporadas(updatedTemporada);
      navigate('/temporadas');

    } catch (error) {
      console.error("Error al actualizar Temporada:", error)
    }
  };
  
  
  const esStringValido = (value) => {
    return isNaN(Number(value));
  }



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
    <div className="m-4">
    <div className="card formMod" style={{ margin: '0 auto', maxWidth: '625px' }}>
    <div className="tituloRegistrar"><div className='tituloR'><h3>MODIFICAR</h3></div></div>
      {temporada && (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="col-12 campoM">
            <label htmlFor="anio" className="form-label text-start w-100">Año</label>
            <input type="text" className={`form-control ${errors.anio ? 'is-invalid' : ''}`} {...register('anio', {
                    required: 'Este campo es obligatorio',
                    value: temporada.anio,
                    pattern: {
                        value: /^[0-9]{4}$/,
                        message: 'Ingrese un año válido de 4 dígitos'
                        },
                        validate: {
                          range: value => (value >= 1950 && value <= new Date().getFullYear()) || 'Ingrese un año entre 1950 y el año actual',
                          unique: validateYearAsync
                        }
                  })} />
                  {errors.anio && <div className="invalid-feedback">{errors.anio.message}</div>}
                  {isChecking && <div className="spinner-border text-primary" role="status"><span className="visually-hidden">Checking...</span></div>}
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
        </form>
      )}
    </div>
    </div>
    </>
  );
};