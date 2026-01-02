import request from "supertest";
import app from "../app.js";

const idPut = 9
const idDelet = 10

describe("Empleados Endpoints", () => {
    // Test para el endpoint GET /empleados
    describe("GET /empleados", () => {
        test("should return all empleados", async () => {
            const res = await request(app).get("/empleados");
            expect(res.status).toBe(200); // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toBeInstanceOf(Array);  // Verifica que el cuerpo de la respuesta es un array
        });
    });

    // Test para el endpoint POST /empleados
    describe("POST /empleados", () => {
        it("should create a new empleado", async () => {
            let newEmpleado = { nombre: "Nuevo Empleado", idEquipo: 1, idRol: 1 };
            const res = await request(app)
                .post("/empleados")
                .send(newEmpleado);
                newEmpleado = res.body;
            expect(res.status).toBe(201);  // Verifica que la respuesta tiene un status 201 (Created)
            expect(res.body).toHaveProperty("idEmpleado");  // Verifica que el cuerpo de la respuesta tiene una propiedad "idEmpleado"
            expect(res.body.nombre).toBe(newEmpleado.nombre);  // Verifica que la propiedad "nombre" del cuerpo de la respuesta es igual a "Nuevo Empleado"
        });
    });

    // Test para el endpoint GET /empleados/:id
    describe("GET /empleados/:id", () => {
        it("should return a specific empleado", async () => {
        // Supongamos que aquí obtenemos el ID de un empleado existente
            const existingEmpleadoId = 1;
            const res = await request(app).get(`/empleados/${existingEmpleadoId}`);
            expect(res.status).toBe(200);  // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toHaveProperty("idEmpleado", existingEmpleadoId); // Verifica que el cuerpo de la respuesta tiene una propiedad "idEmpleado" igual a 1
            expect(res.body).toHaveProperty("nombre");
        });

        it("should return 404 if empleado does not exist", async () => {
            const nonExistingEmpleadoId = 9999;
            const res = await request(app).get(`/empleados/${nonExistingEmpleadoId}`);
            expect(res.status).toBe(404); // Verifica que la respuesta tiene un status 404 (Not Found)
        });
    });

    // Test para el endpoint PUT /empleados/:id
    describe("PUT /empleados/:id", () => {
        it("should update a specific empleado", async () => {
        // Supongamos que aquí obtenemos el ID de un empleado existente
            const newEmpleado = await request(app).get(`/empleados/${idPut}`)    
            const existingEmpleadoId = newEmpleado.body.idEmpleado;
            const updatedEmpleadoData = { nombre: "Nuevo Nombre" };
            const res = await request(app)
                .put(`/empleados/${existingEmpleadoId}`)
                .send(updatedEmpleadoData);
            expect(res.status).toBe(204); // Verifica que la respuesta tiene un status 204 (No Content)
        });
    });

    // Test para el endpoint DELETE /empleados/:id
    describe("DELETE /empleados/:id", () => {
        it("should delete a specific empleado", async () => {
        // Supongamos que aquí obtenemos el ID de un empleado existente
            const newEmpleado = await request(app).get(`/empleados/${idDelet}`)
            const existingEmpleadoId = newEmpleado.body.idEmpleado;
            console.log(newEmpleado.body);
            const res = await request(app).delete(`/empleados/${existingEmpleadoId}`);
            expect(res.status).toBe(204);
        });
    });
});



