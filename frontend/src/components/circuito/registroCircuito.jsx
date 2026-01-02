import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import circuitoServices from '../../services/circuitoServices';

export const Registrocircuitos = () => {
  const { register, handleSubmit, formState: { errors }} = useForm();
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState('');

  const onSubmit = async (data) => {

    const circuito = {  
      nombre: data.name,
      // idGP: data.id, COLO HACE QUE SE CREE ESTO EN BACK EN LOS MODELS CREO 
      ubicacion: data.ubicacion,
      longitud : data.longitud,
    };

    try {
      const response = await circuitoServices.postCircuitos(circuito);
      if (response.data && !response.data.error) {
        navigate('/circuito');
      } else {
        setErrorMessage(response.data.error || 'Error al crear el Circuito');
      }
     } catch (error) {
       console.error('Error al crear Circuito:', error);
       setErrorMessage('Error al crear Circuito');
     }
  };

  const esStringValido = (value) => {
    return isNaN(Number(value));
  }

  return (
        <div className="m-3">
          <h5>Crear Circuito</h5>
          <hr />
          <div className="container mt-4">
            <div className="card" style={{ margin: '0 auto', maxWidth: '625px' }}>
              <form className="row g-3 needs-validation justify-content-center" style={{ margin: '0 auto', maxWidth: '600px' }} noValidate onSubmit={handleSubmit(onSubmit)}>
                <div className="col-12">
                  <label htmlFor="name" className="form-label">Nombre</label>
                  <input type="text" className={`form-control ${errors.name ? 'is-invalid' : ''}`} {...register('name', {
                    required: 'Este campo es obligatorio',
                    validate: value => esStringValido(value) || 'No se permite un nombre solo con números '
                  })} />
                  {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
                </div>
    
                <div className="col-12">
                  <label htmlFor="ubicacion" className="form-label">Ubicación</label>
                  <input type="text" className={`form-control ${errors.ubicacion ? 'is-invalid' : ''}`} {...register('ubicacion', {
                    required: 'Este campo es obligatorio',
                    validate: value => /^[A-Za-z\s]+$/.test(value) || 'Solo se permiten letras'
                  })} />
                  {errors.ubicacion && <div className="invalid-feedback">{errors.ubicacion.message}</div>}
                </div>
    
                <div className="col-12">
                  <label htmlFor="longitud" className="form-label">Longitud</label>
                  <input type="text" className={`form-control ${errors.longitud ? 'is-invalid' : ''}`} {...register('longitud', {
                    required: 'Este campo es obligatorio',
                    validate: value => /^[0-9]+(\.[0-9]{1,2})?$/.test(value) || 'Debe ser un número decimal válido'
                  })} />
                  {errors.longitud && <div className="invalid-feedback">{errors.longitud.message}</div>}
                </div>
    
                <div className="col-12 text-center">
                  <button className="btn btn-outline-secondary" type="submit">Registrar</button>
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
        </div>
  );
};