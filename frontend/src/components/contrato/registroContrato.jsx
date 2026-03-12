import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import contratoServices from "../../services/contratoServices.js";
import pilotosServices from "../../services/pilotoServices.js";
import equiposServices from "../../services/equiposServices.js";
import Menu from "../menu/Menu.jsx";


export const RegistroContrato = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const [pilotos, setPilotos] = useState([]);
  const [equipos, setEquipos] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  // cargar pilotos y equipos
  useEffect(() => {
    const loadData = async () => {
      try {
        const pilotosData = await pilotosServices.getPilotos();
        const equiposData = await equiposServices.getEquipo();
        setPilotos(pilotosData);
        setEquipos(equiposData);
      } catch (error) {
        console.error("Error al cargar pilotos o equipos:", error);
        setErrorMessage("Error al cargar datos necesarios");
      }
    };
    loadData();
  }, []);

  const volver = () => {
    navigate("/contrato");
  };

  const onSubmit = async (data) => {
    const contrato = {
      idPiloto: data.idPiloto,
      idEquipo: data.idEquipo,
      fechaInicio: data.fechaInicio, // YYYY-MM-DD
      fechaFin: data.fechaFin        // YYYY-MM-DD
    };

    try {
      await contratoServices.postcontrato(contrato);
      navigate("/contrato");
    } catch (error) {
      console.error("Error al registrar contrato:", error);
      setErrorMessage("Error al registrar contrato");
    }
  };

  return (
    <>
      <Menu title="Contratos" />

      <div className="container mt-4">
        <div className="card" style={{ margin: "0 auto", maxWidth: "625px" }}>
          <div className="tituloRegistrar">
            <div className="tituloR">
              <h3>REGISTRO</h3>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="row g-3 formulario">

            {/* PILOTO */}
            <div className="col-12">
              <label className="form-label">Piloto:</label>
              <select
                className={`form-control ${errors.idPiloto ? "is-invalid" : ""}`}
                {...register("idPiloto", { required: "Seleccione un piloto" })}
              >
                <option value="">Seleccione un piloto</option>
                {pilotos.map((p) => (
                  <option key={p.idPiloto} value={p.idPiloto}>
                    {p.nombre} {p.apellido}
                  </option>
                ))}
              </select>
              {errors.idPiloto && <div className="invalid-feedback">{errors.idPiloto.message}</div>}
            </div>

            {/* EQUIPO */}
            <div className="col-12">
              <label className="form-label">Equipo:</label>
              <select
                className={`form-control ${errors.idEquipo ? "is-invalid" : ""}`}
                {...register("idEquipo", { required: "Seleccione un equipo" })}
              >
                <option value="">Seleccione un equipo</option>
                {equipos.map((e) => (
                  <option key={e.idEquipo} value={e.idEquipo}>{e.nombre}</option>
                ))}
              </select>
              {errors.idEquipo && <div className="invalid-feedback">{errors.idEquipo.message}</div>}
            </div>

            {/* FECHA INICIO */}
            <div className="col-12">
              <label className="form-label">Fecha Inicio:</label>
              <input
                type="date"
                className={`form-control ${errors.fechaInicio ? "is-invalid" : ""}`}
                {...register("fechaInicio", { required: "Campo obligatorio" })}
              />
              {errors.fechaInicio && <div className="invalid-feedback">{errors.fechaInicio.message}</div>}
            </div>

            {/* FECHA FIN */}
            <div className="col-12">
              <label className="form-label">Fecha Fin:</label>
              <input
                type="date"
                className={`form-control ${errors.fechaFin ? "is-invalid" : ""}`}
                {...register("fechaFin", { required: "Campo obligatorio" })}
              />
              {errors.fechaFin && <div className="invalid-feedback">{errors.fechaFin.message}</div>}
            </div>

            {/* BOTONES */}
            <div className="col-12 mt-3 d-flex justify-content-between">
              <button className="btn btn-outline-secondary" type="submit">Registrar</button>
              <button type="button" className="btn btn-outline-secondary" onClick={volver}>Volver</button>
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
