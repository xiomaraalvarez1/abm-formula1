import request from "supertest";
import app from "../app.js";

const idPut = 9
const idDelet = 11

describe("Circuitos Endpoints", () => {
    // Test para el endpoint GET /circuitos
    describe("GET /circuitos", () => {
        test("should return all circuitos", async () => {
            const res = await request(app).get("/circuitos");
            expect(res.status).toBe(200); // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toBeInstanceOf(Array);  // Verifica que el cuerpo de la respuesta es un array
        });
    });

    // Test para el endpoint POST /circuitos
    describe("POST /circuitos", () => {
        it("should create a new circuito", async () => {
            let newCircuito = { nombre: "Nuevo Circuito" };
            const res = await request(app)
                .post("/circuitos")
                .send(newCircuito);
                newCircuito = res.body;
            expect(res.status).toBe(201);  // Verifica que la respuesta tiene un status 201 (Created)
            expect(res.body).toHaveProperty("idCircuito");  // Verifica que el cuerpo de la respuesta tiene una propiedad "idCircuito"
            expect(res.body.nombre).toBe(newCircuito.nombre);  // Verifica que la propiedad "nombre" del cuerpo de la respuesta es igual a "Nuevo Circuito"
        });
    });

    // Test para el endpoint GET /circuitos/:id
    describe("GET /circuitos/:id", () => {
        it("should return a specific circuito", async () => {
        // Supongamos que aquí obtenemos el ID de un circuito existente
            const existingCircuitoId = 1;
            const res = await request(app).get(`/circuitos/${existingCircuitoId}`);
            expect(res.status).toBe(200);  // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toHaveProperty("idCircuito", existingCircuitoId); // Verifica que el cuerpo de la respuesta tiene una propiedad "idCircuito" igual a 1
            expect(res.body).toHaveProperty("nombre");
        });

        it("should return 404 if circuito does not exist", async () => {
            const nonExistingCircuitoId = 9999;
            const res = await request(app).get(`/circuitos/${nonExistingCircuitoId}`);
            expect(res.status).toBe(404); // Verifica que la respuesta tiene un status 404 (Not Found)
        });
    });

    // Test para el endpoint PUT /circuitos/:id
    describe("PUT /circuitos/:id", () => {
        it("should update a specific circuito", async () => {
        // Supongamos que aquí obtenemos el ID de un circuito existente
            const newCircuito = await request(app).get(`/circuitos/${idPut}`)
            const existingCircuitoId = newCircuito.body.idCircuito;
            const updatedCircuitoData = { nombre: "Nuevo Nombre" };
            const res = await request(app)
                .put(`/circuitos/${existingCircuitoId}`)
                .send(updatedCircuitoData);
            expect(res.status).toBe(204); // Verifica que la respuesta tiene un status 204 (No Content)
        });
    });

    // Test para el endpoint DELETE /circuitos/:id
    describe("DELETE /circuitos/:id", () => {
        it("should delete a specific circuito", async () => {
        // Supongamos que aquí obtenemos el ID de un circuito existente
            const newCircuito = await request(app).get(`/circuitos/${idDelet}`)
            const existingCircuitoId = newCircuito.body.idCircuito;
            console.log(newCircuito.body);
            const res = await request(app).delete(`/circuitos/${existingCircuitoId}`);
            expect(res.status).toBe(204);
        });
    });
});
