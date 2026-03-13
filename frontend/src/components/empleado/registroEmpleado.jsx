import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import empleadosService from "../../services/empleadosService";

export const RegistrarEmpleado = () => {

  const { register, handleSubmit, formState: { errors } } = useForm();

  const navigate = useNavigate();

  const [roles, setRoles] = useState([]);
  const [equipos, setEquipos] = useState([]);

  const esStringValido = (value) => {
    return isNaN(Number(value));
  };

  useEffect(() => {

    empleadosService
      .getRoles()
      .then((data) => setRoles(data));

    empleadosService
      .getEquipos()
      .then((data) => setEquipos(data));

  }, []);


  const onSubmit = async (data) => {

    const nuevoEmpleado = {
      nombre: data.nombre,
      apellido: data.apellido,
      nacionalidad: data.nacionalidad,
      fechaNacimiento: data.fechaNacimiento,
      idRol: data.idRol,
      idEquipo: data.idEquipo
    };

    try {

      await empleadosService.postEmpleados(nuevoEmpleado);

      navigate("/empleado");

    } catch (error) {

      console.error("Error al registrar empleado:", error);

    }

  };


  return (

    <div className="m-3">

      <h2>Registrar Empleado</h2>

      <form onSubmit={handleSubmit(onSubmit)}>

        <div className="mb-3">
          <label className="form-label">Nombre</label>

          <input
            type="text"
            className={`form-control ${errors.nombre ? "is-invalid" : ""}`}

            {...register("nombre", {
              required: "Este campo es obligatorio",
              validate: value =>
                esStringValido(value) || "No se permiten solo números"
            })}
          />

          {errors.nombre &&
            <div className="invalid-feedback">
              {errors.nombre.message}
            </div>}
        </div>


        <div className="mb-3">
          <label className="form-label">Apellido</label>

          <input
            type="text"
            className={`form-control ${errors.apellido ? "is-invalid" : ""}`}

            {...register("apellido", {
              required: "Este campo es obligatorio",
              validate: value =>
                esStringValido(value) || "No se permiten solo números"
            })}
          />

          {errors.apellido &&
            <div className="invalid-feedback">
              {errors.apellido.message}
            </div>}
        </div>


        <div className="mb-3">
          <label className="form-label">Nacionalidad</label>

          <input
            type="text"
            className={`form-control ${errors.nacionalidad ? "is-invalid" : ""}`}

            {...register("nacionalidad", {
              required: "Este campo es obligatorio"
            })}
          />

          {errors.nacionalidad &&
            <div className="invalid-feedback">
              {errors.nacionalidad.message}
            </div>}
        </div>


        <div className="mb-3">
          <label className="form-label">Fecha de nacimiento</label>

          <input
            type="date"
            className={`form-control ${errors.fechaNacimiento ? "is-invalid" : ""}`}

            {...register("fechaNacimiento", {
              required: "Este campo es obligatorio"
            })}
          />

          {errors.fechaNacimiento &&
            <div className="invalid-feedback">
              {errors.fechaNacimiento.message}
            </div>}
        </div>


        <div className="mb-3">

          <label className="form-label">Equipo</label>

          <select
            className={`form-control ${errors.idEquipo ? "is-invalid" : ""}`}

            {...register("idEquipo", {
              required: "Debe seleccionar un equipo"
            })}
          >

            <option value="">Seleccione un equipo</option>

            {equipos.map((eq) => (
              <option key={eq.idEquipo} value={eq.idEquipo}>
                {eq.nombre}
              </option>
            ))}

          </select>

          {errors.idEquipo &&
            <div className="invalid-feedback">
              {errors.idEquipo.message}
            </div>}

        </div>


        <div className="mb-3">

          <label className="form-label">Rol</label>

          <select
            className={`form-control ${errors.idRol ? "is-invalid" : ""}`}

            {...register("idRol", {
              required: "Debe seleccionar un rol"
            })}
          >

            <option value="">Seleccione un rol</option>

            {roles.map((r) => (
              <option key={r.idRol} value={r.idRol}>
                {r.nombre}
              </option>
            ))}

          </select>

          {errors.idRol &&
            <div className="invalid-feedback">
              {errors.idRol.message}
            </div>}

        </div>


        <button className="btn btn-success" type="submit">
          Registrar
        </button>

      </form>

    </div>

  );

};