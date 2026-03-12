import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useLocation } from "react-router-dom";
import contratoServices from "../../services/contratoServices.js";
import pilotosServices from "../../services/pilotoServices.js";
import equiposServices from "../../services/equiposServices.js";
import Menu from "../menu/Menu.jsx";

export const ActualizarContrato = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const navigate = useNavigate();
  const { state } = useLocation(); // trae idContrato desde la tabla

  const [contrato, setContrato] = useState(null);
  const [pilotos, setPilotos] = useState([]);
  const [equipos, setEquipos] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  // =======================
  // Cargar contrato y listas
  // =======================
  useEffect(() => {
  if (contrato && pilotos.length && equipos.length) {
    reset({
      piloto: String(contrato.idPiloto),
      equipo: String(contrato.idEquipo),
      fechaInicio: contrato.fechaInicio?.slice(0, 10),
      fechaFin: contrato.fechaFin?.slice(0, 10)
    });
  }
}, [contrato, pilotos, equipos, reset]);


  // =======================
  // Precargar formulario
  // =======================
  useEffect(() => {
    if (contrato) {
      reset({
        piloto: String(contrato.idPiloto),
        equipo: String(contrato.idEquipo),
        fechaInicio: contrato.fechaInicio?.slice(0, 10),
        fechaFin: contrato.fechaFin?.slice(0, 10)
      });
    }
  }, [contrato, reset]);

  const volver = () => navigate("/contrato");

  // =======================
  // Guardar cambios
  // =======================
  const onSubmit = async (data) => {
    const contratoActualizado = {
      idContrato: state.idContrato,
      idPiloto: Number(data.piloto), // convertir a número si el back espera number
      idEquipo: Number(data.equipo),
      fechaInicio: data.fechaInicio,
      fechaFin: data.fechaFin
    };

    try {
      // Aquí usar put si tu back tiene endpoint PUT para actualizar
      await contratoServices.putContrato(contratoActualizado);
      navigate("/contrato");
    } catch (error) {
      console.error("Error al actualizar contrato:", error);
      setErrorMessage("Error al actualizar contrato");
    }
  };

  return (
    <>
      <Menu title="Contratos" />
      <div className="m-4">
        <div className="card formMod" style={{ margin: "0 auto", maxWidth: "625px" }}>
          <div className="tituloRegistrar">
            <div className="tituloR">
              <h3>MODIFICAR CONTRATO</h3>
            </div>
          </div>

          {contrato && (
            <form onSubmit={handleSubmit(onSubmit)} className="row g-3 formulario">

              {/* EQUIPO */}
              <div className="col-12 campoM">
                <label className="form-label">Equipo:</label>
                <select className={`form-control ${errors.equipo ? "is-invalid" : ""}`} {...register("equipo", { required: "Campo obligatorio" })}>
                  <option value="">Selecciona un equipo</option>
                  {equipos.map((e) => (
                    <option key={e.idEquipo} value={String(e.idEquipo)}>
                      {e.nombre}
                    </option>
                  ))}
                </select>
                {errors.equipo && <div className="invalid-feedback">{errors.equipo.message}</div>}
              </div>

              {/* PILOTO */}
              <div className="col-12 campoM">
                <label className="form-label">Piloto:</label>
                <select className={`form-control ${errors.piloto ? "is-invalid" : ""}`} {...register("piloto", { required: "Campo obligatorio" })}>
                  <option value="">Selecciona un piloto</option>
                  {pilotos.map((p) => (
                    <option key={p.idPiloto} value={String(p.idPiloto)}>
                      {p.nombre} {p.apellido}
                    </option>
                  ))}
                </select>
                {errors.piloto && <div className="invalid-feedback">{errors.piloto.message}</div>}
              </div>

              {/* FECHA INICIO */}
              <div className="col-12 campoM">
                <label className="form-label">Fecha Inicio:</label>
                <input type="date" className={`form-control ${errors.fechaInicio ? "is-invalid" : ""}`} {...register("fechaInicio", { required: "Campo obligatorio" })} />
                {errors.fechaInicio && <div className="invalid-feedback">{errors.fechaInicio.message}</div>}
              </div>

              {/* FECHA FIN */}
              <div className="col-12 campoM">
                <label className="form-label">Fecha Fin:</label>
                <input type="date" className={`form-control ${errors.fechaFin ? "is-invalid" : ""}`} {...register("fechaFin", { required: "Campo obligatorio" })} />
                {errors.fechaFin && <div className="invalid-feedback">{errors.fechaFin.message}</div>}
              </div>

              {/* BOTONES */}
              <div className="row botonesRV">
                <div className="col-6">
                  <button type="submit" className="btn btn-outline-secondary">Guardar cambios</button>
                </div>
                <div className="col-6">
                  <button type="button" className="btn btn-outline-secondary" onClick={volver}>Volver</button>
                </div>
              </div>

              {errorMessage && (
                <div className="col-12 mt-3">
                  <div className="alert alert-danger">{errorMessage}</div>
                </div>
              )}

            </form>
          )}
        </div>
      </div>
    </>
  );
};
