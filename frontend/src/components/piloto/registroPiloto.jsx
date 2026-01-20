import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import pilotosServices from "../../services/pilotoServices.js";
import Menu from "../menu/Menu.jsx";
import "./piloto.css";
import { useState } from "react";


export const RegistroPiloto = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");

  const volver = () => {
    navigate("/piloto");
  };

  const esStringValido = (value) => {
    return isNaN(Number(value));
  };

  const onSubmit = async (data) => {
    const piloto = {
      nombre: data.nombre,
      apellido: data.apellido,
      nacionalidad: data.nacionalidad,
      fechaNacimiento: data.fechaNacimiento // YYYY-MM-DD
    };

    try {
      const response = await pilotosServices.postPilotos(piloto);
      if (!response?.error) {
        navigate("/piloto");
      } else {
        setErrorMessage(response.error);
      }
    } catch (error) {
      console.error("Error al crear piloto:", error);
      setErrorMessage("Error al crear piloto");
    }
  };

  return (
    <>
      <Menu title="Pilotos" />

      <div className="container mt-4">
        <div className="card" style={{ margin: "0 auto", maxWidth: "625px" }}>
          <div className="tituloRegistrar">
            <div className="tituloR">
              <h3>REGISTRO</h3>
            </div>
          </div>

          <form
            className="row g-3 formulario"
            onSubmit={handleSubmit(onSubmit)}
          >
            {/* NOMBRE */}
            <div className="col-12">
              <label className="form-label">Nombre:</label>
              <input
                type="text"
                className={`form-control ${errors.nombre ? "is-invalid" : ""}`}
                {...register("nombre", {
                  required: "Campo obligatorio",
                  validate: value =>
                    esStringValido(value) || "No se permiten solo números"
                })}
              />
              {errors.nombre && (
                <div className="invalid-feedback">{errors.nombre.message}</div>
              )}
            </div>

            {/* APELLIDO */}
            <div className="col-12">
              <label className="form-label">Apellido:</label>
              <input
                type="text"
                className={`form-control ${errors.apellido ? "is-invalid" : ""}`}
                {...register("apellido", {
                  required: "Campo obligatorio",
                  validate: value =>
                    esStringValido(value) || "No se permiten solo números"
                })}
              />
              {errors.apellido && (
                <div className="invalid-feedback">{errors.apellido.message}</div>
              )}
            </div>

            {/* NACIONALIDAD */}
            <div className="col-12">
              <label className="form-label">Nacionalidad:</label>
              <input
                type="text"
                className={`form-control ${errors.nacionalidad ? "is-invalid" : ""}`}
                {...register("nacionalidad", {
                  required: "Campo obligatorio"
                })}
              />
              {errors.nacionalidad && (
                <div className="invalid-feedback">
                  {errors.nacionalidad.message}
                </div>
              )}
            </div>

            {/* FECHA NACIMIENTO */}
            <div className="col-12">
              <label className="form-label">Fecha de nacimiento:</label>
              <input
                type="date"
                className={`form-control ${errors.fechaNacimiento ? "is-invalid" : ""}`}
                {...register("fechaNacimiento", {
                  required: "Campo obligatorio"
                })}
              />
              {errors.fechaNacimiento && (
                <div className="invalid-feedback">
                  {errors.fechaNacimiento.message}
                </div>
              )}
            </div>

            {/* BOTONES */}
            <div className="col-12">
              <div className="row">
                <div className="col-6">
                  <button className="btn btn-outline-secondary" type="submit">
                    Registrar
                  </button>
                </div>
                <div className="col-6">
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={volver}
                  >
                    Volver
                  </button>
                </div>
              </div>
            </div>

            {errorMessage && (
              <div className="col-12 mt-3">
                <div className="alert alert-danger">{errorMessage}</div>
              </div>
            )}
          </form>
        </div>
      </div>
    </>
  );
};
