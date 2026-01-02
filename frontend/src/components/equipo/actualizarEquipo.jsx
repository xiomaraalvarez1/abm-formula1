import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useSearchParams, useLocation } from "react-router-dom";
import equiposServices from "../../services/equiposServices";

export const ActualizarEquipo = () => {
  const {} = useSearchParams();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const [equipo, setEquipo] = useState();
  const { state } = useLocation(); 

  useEffect(() => {
    console.log(state.idEquipo)
    equiposServices.getEquipolById(state.idEquipo).then((data)=> setEquipo(data))
  }, []);


  const onSubmit = async (data) => {
    const updatedEquipo= {
      idEquipo: state.idEquipo,
      nombre: data.nombre,
      sede: data.sede,
    };
    try {
      await equiposServices.putEquipo(updatedEquipo);
      navigate('/equipo');

    } catch (error) {
      console.error("Error al actualizar circuito:", error)
    }
  };
  const esStringValido = (value) => {
    return isNaN(Number(value));
  }



  return (
    <div className="m-3">
      <h2>Actualizar Equipo</h2>
      {equipo && (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <label htmlFor="nombre" className="form-label">Nombre</label>
            <input type="text" className={`form-control ${errors.nombre ? 'is-invalid' : ''}`} {...register('nombre', {
                    required: 'Este campo es obligatorio',
                    value: equipo.nombre,
                    validate: value => esStringValido(value) || 'No se permite un nombre solo con números '
                  })} />
                  {errors.nombre && <div className="invalid-feedback">{errors.nombre.message}</div>}
          </div>
          <div className="mb-3">
            <label htmlFor="sede" className="form-label">Sede</label>
            <input
              type="text"
              {...register("sede", {
                value: equipo.sede,
                required: "Este campo es requerido",
                validate: value => /^[A-Za-z\s]+$/.test(value) || 'Solo se permiten letras'
              })}
              className={`form-control ${errors.sede ? 'is-invalid' : ''}`}
            />
            {errors.sede && <div className="invalid-feedback">{errors.sede.message}</div>}
          </div>
          <button className="btn btn-primary" type="submit">
            Actualizar
          </button>
        </form>
      )}
    </div>
  )
}