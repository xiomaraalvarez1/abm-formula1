import { useEffect, useState } from "react";
import contratoServices from "../../services/contratoServices.js";
import Menu from "../menu/Menu.jsx";
import { useNavigate } from "react-router-dom";

export const ConsultaContrato = () => {
  const [contratos, setContratos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await contratoServices.getContratos();
        setContratos(data);
      } catch (error) {
        console.error("Error al cargar contratos:", error);
      }
    };
    loadData();
  }, []);

  const registrar = () => {
    navigate("/contrato/crear");
  };

  const modificar = (idContrato) => {
    navigate("/contrato/editar", { state: { idContrato } });
  };

  const borrar = async (idContrato) => {
    if (!window.confirm("¿Desea eliminar este contrato?")) return;

    try {
      await contratoServices.deleteContrato(idContrato);
      // recargar tabla después de eliminar
      const data = await contratoServices.getContratos();
      setContratos(data);
    } catch (error) {
      console.error("Error al eliminar contrato:", error);
      alert("No se pudo eliminar el contrato");
    }
  };

  return (
    <>
      <Menu title="Contratos" />

      <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4>Listado de Contratos</h4>
          <button className="btn btn-danger" onClick={registrar}>
            Nuevo Registro
          </button>
        </div>

        <table className="table table-striped">
          <thead className="table-secondary">
            <tr>
              <th>ID</th>
              <th>Equipo</th>
              <th>Piloto</th>
              <th>Fecha Inicio</th>
              <th>Fecha Fin</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(contratos) && contratos.map((c) => (
              <tr key={c.idContrato}>
                <td>{c.idContrato}</td>
                <td>{c.equipo?.nombre}</td>
                <td>{c.piloto?.nombre} {c.piloto?.apellido}</td>
                <td>{c.fechaInicio?.slice(0, 10)}</td>
                <td>{c.fechaFin?.slice(0, 10)}</td>
                <td>
                  <button
                    className="btn btn-outline-secondary me-2"
                    onClick={() => modificar(c.idContrato)}
                  >
                    Modificar
                  </button>
                  <button
                    className="btn btn-outline-danger"
                    onClick={() => borrar(c.idContrato)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};
