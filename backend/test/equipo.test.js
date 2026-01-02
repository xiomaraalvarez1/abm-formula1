import request from "supertest";
import app from "../app.js";

const idPut = 9
const idDelet = 11

describe("Equipos Endpoints", () => {
    // Test para el endpoint GET /equipos
    describe("GET /equipos", () => {
        test("should return all equipos", async () => {
            const res = await request(app).get("/equipos");
            expect(res.status).toBe(200); // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toBeInstanceOf(Array);  // Verifica que el cuerpo de la respuesta es un array
        });
    });

    // Test para el endpoint POST /equipos
    describe("POST /equipos", () => {
        it("should create a new equipo", async () => {
            let newEquipo = { nombre: "Nuevo Equipo" };
            const res = await request(app)
                .post("/equipos")
                .send(newEquipo);
                newEquipo = res.body;
            expect(res.status).toBe(201);  // Verifica que la respuesta tiene un status 201 (Created)
            expect(res.body).toHaveProperty("idEquipo");  // Verifica que el cuerpo de la respuesta tiene una propiedad "idEquipo"
            expect(res.body.nombre).toBe(newEquipo.nombre);  // Verifica que la propiedad "nombre" del cuerpo de la respuesta es igual a "Nuevo Equipo"
        });
    });

    // Test para el endpoint GET /equipos/:id
    describe("GET /equipos/:id", () => {
        it("should return a specific equipo", async () => {
        // Supongamos que aquí obtenemos el ID de un equipo existente
            const existingEquipoId = 1;
            const res = await request(app).get(`/equipos/${existingEquipoId}`);
            expect(res.status).toBe(200);  // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toHaveProperty("idEquipo", existingEquipoId); // Verifica que el cuerpo de la respuesta tiene una propiedad "idEquipo" igual a 1
            expect(res.body).toHaveProperty("nombre");
        });

        it("should return 404 if equipo does not exist", async () => {
            const nonExistingEquipoId = 9999;
            const res = await request(app).get(`/equipos/${nonExistingEquipoId}`);
            expect(res.status).toBe(404); // Verifica que la respuesta tiene un status 404 (Not Found)
        });
    });

    // Test para el endpoint PUT /equipos/:id
    describe("PUT /equipos/:id", () => {
        it("should update a specific equipo", async () => {
        // Supongamos que aquí obtenemos el ID de un equipo existente
            const newEquipo = await request(app).get(`/equipos/${idPut}`)    
            const existingEquipoId = newEquipo.body.idEquipo;
            const updatedEquipoData = { nombre: "Nuevo Nombre" };
            const res = await request(app)
                .put(`/equipos/${existingEquipoId}`)
                .send(updatedEquipoData);
            expect(res.status).toBe(204); // Verifica que la respuesta tiene un status 204 (No Content)
        });
    });

    // Test para el endpoint DELETE /equipos/:id
    describe("DELETE /equipos/:id", () => {
        it("should delete a specific equipo", async () => {
        // Supongamos que aquí obtenemos el ID de un equipo existente
            const newEquipo = await request(app).get(`/equipos/${idDelet}`)
            const existingEquipoId = newEquipo.body.idEquipo;
            console.log(newEquipo.body);
            const res = await request(app).delete(`/equipos/${existingEquipoId}`);
            expect(res.status).toBe(204);
        });
    });
});


