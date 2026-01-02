import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import equiposServices from '../../services/equiposServices';

export const RegistroEquipo = () => {
  const { register, handleSubmit, formState: { errors }} = useForm();
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState('');

  const onSubmit = async (data) => {

    const equipo = {  
      nombre: data.nombre,
      sede: data.sede,
    };

    try {
      const response = await equiposServices.postEquipo(equipo);
      if (response.data && !response.data.error) {
        navigate('/equipo');
      } else {
        setErrorMessage(response.data.error || 'Error al crear el Equipo');
      }
     } catch (error) {
       console.error('Error al crear Equipo:', error);
       setErrorMessage('Error al crear Equipo');
     }
  };

  const esStringValido = (value) => {
    return isNaN(Number(value));
  }

  return (
        <div className="m-3">
          <h5>Crear Equipo</h5>
          <hr />
          <div className="container mt-4">
            <div className="card" style={{ margin: '0 auto', maxWidth: '625px' }}>
              <form className="row g-3 needs-validation justify-content-center" style={{ margin: '0 auto', maxWidth: '600px' }} noValidate onSubmit={handleSubmit(onSubmit)}>
                <div className="col-12">
                  <label htmlFor="nombre" className="form-label">Nombre</label>
                  <input type="text" className={`form-control ${errors.nombre ? 'is-invalid' : ''}`} {...register('nombre', {
                    required: 'Este campo es obligatorio',
                    validate: value => esStringValido(value) || 'No se permite un nombre solo con números '
                  })} />
                  {errors.nombre && <div className="invalid-feedback">{errors.nombre.message}</div>}
                </div>
    
                <div className="col-12">
                  <label htmlFor="sede" className="form-label">Sede</label>
                  <input type="text" className={`form-control ${errors.sede ? 'is-invalid' : ''}`} {...register('sede', {
                    required: 'Este campo es obligatorio',
                    validate: value => /^[A-Za-z\s]+$/.test(value) || 'Solo se permiten letras'
                  })} />
                  {errors.sede && <div className="invalid-feedback">{errors.sede.message}</div>}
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