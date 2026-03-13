import './App.css';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ConsultaGranPremios } from "./components/granPremio/granPremioTable";
import { RegistroGranPremios } from "./components/granPremio/registro";
import { ActualizarGranPremio} from "./components/granPremio/actualizar";
import { Botones } from "./components/Botones/botones";
import { ConsultaCircuito} from "./components/circuito/circuitoTable";
import { ActualizarCircuito } from "./components/circuito/actualizarCircuito";
import { Registrocircuitos} from "./components/circuito/registroCircuito";
import { ConsultaEquipo } from './components/equipo/equipoTable';
import { ActualizarEquipo } from './components/equipo/actualizarEquipo';
import { RegistroEquipo } from './components/equipo/registroEquipo';
import { ConsultaAutomoviles } from './components/automovil/automovilTable';
import { RegistroAutomovil } from './components/automovil/registroAutomovil';
import { ActualizarAutomovil } from './components/automovil/actualizarAutomovil';
import { ConsultaTemporada } from './components/temporada/temporadaTable';
import { RegistroTemporada } from './components/temporada/registroTemporada';
import { ActualizarTemporada } from './components/temporada/actualizarTemporada';
import { ConsultaPiloto } from './components/piloto/piloto.jsx';
import { ActualizarPiloto } from './components/piloto/actualizarPiloto.jsx';
import { RegistroPiloto } from './components/piloto/registroPiloto.jsx';
import { ConsultaContrato } from './components/contrato/contratoTable.jsx'; 
import { RegistroContrato } from './components/contrato/registroContrato.jsx';
import { ActualizarContrato } from './components/contrato/actualizarContrato.jsx';
import { ConsultaEmpleado } from './components/empleado/empleadoTable.jsx';
import { ActualizarEmpleado } from './components/empleado/actualizarEmpleado.jsx';
import { RegistrarEmpleado } from './components/empleado/registroEmpleado.jsx';

import './App.css';

//Modificar las rutas 
function App() {
  return (
    <> 
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Botones/>} />

          <Route path="/granPremio" element={<ConsultaGranPremios />} />
          <Route path='/granPremio/crear' element={<RegistroGranPremios/>}/>
          <Route path='/granPremio/editar' element={<ActualizarGranPremio/>}/>

          <Route path='/circuito' element={<ConsultaCircuito/>}/>
          <Route path='/circuito/editar' element={<ActualizarCircuito/>}/>
          <Route path='/circuito/crear' element={<Registrocircuitos/>}/>

          <Route path='/equipo' element={<ConsultaEquipo/>}/>
          <Route path='/equipo/editar' element={<ActualizarEquipo/>}/>
          <Route path='/equipo/crear' element={<RegistroEquipo/>}/>

          <Route path='/automoviles' element={<ConsultaAutomoviles/>}/>
          <Route path='/automoviles/editar' element={<ActualizarAutomovil/>}/>
          <Route path='/automoviles/crear' element={<RegistroAutomovil/>}/>

          <Route path='/temporadas' element={<ConsultaTemporada/>}/>
          <Route path='/temporadas/editar' element={<ActualizarTemporada/>}/>
          <Route path='/temporadas/crear' element={<RegistroTemporada/>}/>

          <Route path='/piloto' element={<ConsultaPiloto/>}/>
          <Route path='/piloto/editar' element={<ActualizarPiloto/>}/>
          <Route path='/piloto/crear' element={<RegistroPiloto/>}/>

          <Route path='/contrato' element={<ConsultaContrato/>}/>
          <Route path='/contrato/crear' element={<RegistroContrato/>}/>
          <Route path='/contrato/editar' element={<ActualizarContrato/>}/>

          <Route path='/empleado' element={<ConsultaEmpleado/>}/>
          <Route path='/empleado/editar' element={<ActualizarEmpleado/>}/>
          <Route path='/empleado/crear' element={<RegistrarEmpleado/>}/>

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;
