import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useSearchParams, useLocation } from "react-router-dom";
import circuitoServices from "../../services/circuitoServices";

export const ActualizarCircuito = () => {
  const {} = useSearchParams();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const [circuito, setCircuito] = useState();
  const { state } = useLocation();

  const normalizeDecimal = (value) => {
    if (typeof value === 'string') {
      return parseFloat(value.replace(',', '.'));
    }
    if (typeof value === 'number') {
      return value;
    }
    return NaN;
  };
  

  const validateDecimal = (value) => {
    const normalizedValue = normalizeDecimal(value);
    if (isNaN(normalizedValue)) {
      return "La longitud debe ser un número";
    }
    const regex = /^\d{1,3}(\.\d{1,2})?$/; // 1-3 dígitos antes del punto, 1-2 dígitos después del punto
    return regex.test(normalizedValue) || "La longitud debe ser un número con hasta 3 dígitos enteros y 2 decimales";
  };

  useEffect(() => {
    console.log(state.idCircuito)
    circuitoServices.getCircuitoslById(state.idCircuito).then((data)=> setCircuito(data))
  }, []);


  const onSubmit = async (data) => {
    const updatedCircuito = {
      idCircuito: state.idCircuito,
      nombre: data.nombre,
      ubicacion: data.ubicacion,
      longitud: normalizeDecimal(data.longitud)
    };
    try {
      await circuitoServices.putCircuitos(updatedCircuito);
      navigate('/circuito');

    } catch (error) {
      console.error("Error al actualizar circuito:", error)
    }
  };
  const esStringValido = (value) => {
    return isNaN(Number(value));
  }



  return (
    <div className="m-3">
      <h2>Actualizar Circuito</h2>
      {circuito && (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <label htmlFor="nombre" className="form-label">Nombre</label>
            <input type="text" className={`form-control ${errors.nombre ? 'is-invalid' : ''}`} {...register('nombre', {
                    required: 'Este campo es obligatorio',
                    value: circuito.nombre,
                    validate: value => esStringValido(value) || 'No se permite un nombre solo con números '
                  })} />
                  {errors.nombre && <div className="invalid-feedback">{errors.nombre.message}</div>}
          </div>
          <div className="mb-3">
            <label htmlFor="ubicacion" className="form-label">Ubicación</label>
            <input
              type="text"
              {...register("ubicacion", {
                value: circuito.ubicacion,
                required: "Este campo es requerido",
                validate: value => /^[A-Za-z\s]+$/.test(value) || 'Solo se permiten letras'
              })}
              className={`form-control ${errors.ubicacion ? 'is-invalid' : ''}`}
            />
            {errors.ubicacion && <div className="invalid-feedback">{errors.ubicacion.message}</div>}
          </div>
          <div className="mb-3">
            <label htmlFor="longitud" className="form-label">Longitud</label>
            <input
              type="text"
              {...register("longitud", {
                value: circuito.longitud,
                required: "Este campo es requerido",
                validate: value => /^[0-9]+([.,][0-9]{1,2})?$/.test(value)  || 'Debe ser un número decimal válido'
              })}
              className={`form-control ${errors.longitud ? 'is-invalid' : ''}`}
            />
            {errors.longitud && <div className="invalid-feedback">{errors.longitud.message}</div>}
          </div>
          <button className="btn btn-primary" type="submit">
            Actualizar
          </button>
        </form>
      )}
    </div>
  )
}