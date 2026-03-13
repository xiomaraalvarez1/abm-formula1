import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import contratoServices from "../../services/contratoServices.js";
import Menu from "../menu/Menu.jsx";
import { useNavigate } from "react-router-dom";

export const ConsultaContrato = () => {

  const [contratos, setContratos] = useState([]);
  const [contratosOriginal, setContratosOriginal] = useState([]);

  const { register, handleSubmit, reset } = useForm();

  const navigate = useNavigate();


  useEffect(() => {

    const loadData = async () => {

      try {

        const data = await contratoServices.getContratos();

        setContratos(data);
        setContratosOriginal(data);

      } catch (error) {

        console.error("Error al cargar contratos:", error);

      }

    };

    loadData();

  }, []);



  const filterSubmit = (data) => {

    const filtro = data.filtro?.toLowerCase();

    if (!filtro) {

      setContratos(contratosOriginal);
      return;

    }

    const filtrados = contratosOriginal.filter(c =>
      c.equipo?.nombre?.toLowerCase().includes(filtro)
    );

    setContratos(filtrados);

  };


  const limpiarFiltro = () => {

    setContratos(contratosOriginal);
    reset();

  };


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

      const data = await contratoServices.getContratos();

      setContratos(data);
      setContratosOriginal(data);

    } catch (error) {

      console.error("Error al eliminar contrato:", error);
      alert("No se pudo eliminar el contrato");

    }

  };


  return (

    <>

      <Menu title="Contratos" />

      <div className="container mt-4">

        <h4>Listado de Contratos</h4>

        <form onSubmit={handleSubmit(filterSubmit)} className="mb-3">

          <div className="d-flex justify-content-between">

            <div className="w-50 me-3">

              <input
                type="text"
                placeholder="Filtrar por equipo..."
                className="form-control"
                {...register("filtro")}
              />

            </div>

            <div>

              <button type="submit" className="btn btn-secondary me-2">
                Filtrar
              </button>

              <button
                type="button"
                className="btn btn-outline-secondary me-2"
                onClick={limpiarFiltro}
              >
                Limpiar
              </button>

              <button
                type="button"
                className="btn btn-danger"
                onClick={registrar}
              >
                Nuevo Registro
              </button>

            </div>

          </div>

        </form>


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

            {contratos.map((c) => (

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