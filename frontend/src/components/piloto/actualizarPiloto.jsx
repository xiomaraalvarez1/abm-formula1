import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useLocation } from "react-router-dom";
import pilotosServices from "../../services/pilotoServices.js";
import Menu from "../menu/Menu.jsx";
import "./piloto.css";

export const ActualizarPiloto = () => {

  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const navigate = useNavigate();
  const { state } = useLocation();

  const [piloto, setPiloto] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");


  /* ======================
     GET PILOTO BY ID
  ======================= */
  useEffect(() => {
    pilotosServices
      .getPilotoslById(state.idPiloto)
      .then((data) => setPiloto(data))
      .catch(() => setErrorMessage("Error al obtener el piloto"));
  }, []);

  useEffect(() => {
  if (piloto) {
    reset({
      nombre: piloto.nombre,
      apellido: piloto.apellido,
      nacionalidad: piloto.nacionalidad,
      fechaNacimiento: piloto.fechaNacimiento?.slice(0, 10)
    });
  }
}, [piloto, reset]);


  const volver = () => {
    navigate("/pilotos");
  };

  
  /* ======================
     SUBMIT
  ======================= */
  const onSubmit = async (data) => {
    const pilotoActualizado = {
      idPiloto: state.idPiloto,
      nombre: data.nombre,
      apellido: data.apellido,
      nacionalidad: data.nacionalidad,
      fechaNacimiento: data.fechaNacimiento
    };

    try {
      await pilotosServices.putPilotos(pilotoActualizado);
      navigate("/piloto");
    } catch (error) {
      console.error("Error al actualizar piloto", error);
      setErrorMessage("Error al actualizar el piloto");
    }
  };

  const esStringValido = (value) => {
    return isNaN(Number(value));
  };

  return (
    <>
      <Menu title="Pilotos" />

      <div className="m-4">
        <div
          className="card formMod"
          style={{ margin: "0 auto", maxWidth: "625px" }}
        >
          <div className="tituloRegistrar">
            <div className="tituloR">
              <h3>MODIFICAR</h3>
            </div>
          </div>

          {piloto && (
            <form onSubmit={handleSubmit(onSubmit)}>

              {/* NOMBRE */}
              <div className="col-12 campoM">
                <label className="form-label text-start w-100">Nombre:</label>
                <input
                  type="text"
                  className={`form-control ${errors.nombre ? "is-invalid" : ""}`}
                  {...register("nombre", {
                    value: piloto.nombre,
                    required: "Este campo es obligatorio",
                    validate: value =>
                      esStringValido(value) || "No se permite solo números"
                  })}
                />
                {errors.nombre && (
                  <div className="invalid-feedback">
                    {errors.nombre.message}
                  </div>
                )}
              </div>

              {/* APELLIDO */}
              <div className="col-12 campoM">
                <label className="form-label text-start w-100">Apellido:</label>
                <input
                  type="text"
                  className={`form-control ${errors.apellido ? "is-invalid" : ""}`}
                  {...register("apellido", {
                    value: piloto.apellido,
                    required: "Este campo es obligatorio",
                    validate: value =>
                      esStringValido(value) || "No se permite solo números"
                  })}
                />
                {errors.apellido && (
                  <div className="invalid-feedback">
                    {errors.apellido.message}
                  </div>
                )}
              </div>

              {/* NACIONALIDAD */}
              <div className="col-12 campoM">
                <label className="form-label text-start w-100">
                  Nacionalidad:
                </label>
                <input
                  type="text"
                  className={`form-control ${errors.nacionalidad ? "is-invalid" : ""}`}
                  {...register("nacionalidad", {
                    value: piloto.nacionalidad,
                    required: "Este campo es obligatorio"
                  })}
                />
                {errors.nacionalidad && (
                  <div className="invalid-feedback">
                    {errors.nacionalidad.message}
                  </div>
                )}
              </div>

              {/* FECHA NACIMIENTO */}
              <div className="col-12 campoM">
                <label className="form-label text-start w-100">
                  Fecha de nacimiento (AAAA-MM-DD):
                </label>
                <input
                  type="text"
                  className={`form-control ${errors.fechaNacimiento ? "is-invalid" : ""}`}
                  placeholder="1999-12-31"
                  {...register("fechaNacimiento", {
                    required: "Este campo es obligatorio",
                    pattern: {
                      value: /^\d{4}\-\d{2}\-\d{2}$/,
                      message: "Formato válido: AAAA-MM-DD"
                    }
                  })}
                />
                {errors.fechaNacimiento && (
                  <div className="invalid-feedback">
                    {errors.fechaNacimiento.message}
                  </div>
                )}
              </div>

              {/* BOTONES */}
              <div className="row botonesRV">
                <div className="col-6">
                  <button
                    className="btn btn-outline-secondary"
                    type="submit"
                  >
                    Guardar cambios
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

              {errorMessage && (
                <div className="col-12 mt-3">
                  <div className="alert alert-danger">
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
