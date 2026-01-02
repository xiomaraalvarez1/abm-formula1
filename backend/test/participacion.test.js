import request from "supertest";
import app from "../app.js";

const idPut = 9
const idDelet = 10

describe("participaciones Endpoints", () => {
    // Test para el endpoint GET /participaciones
    describe("GET /participaciones", () => {
        test("should return all participaciones", async () => {
            const res = await request(app).get("/participaciones");
            expect(res.status).toBe(200); // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toBeInstanceOf(Array);  // Verifica que el cuerpo de la respuesta es un array
        });
    });

    // Test para el endpoint POST /participaciones
    describe("POST /participaciones", () => {
        it("should create a new participacion", async () => {
            let newParticipacion = { posicion: 100, idPiloto: 1, idGP: 1 };
            const res = await request(app)
                .post("/participaciones")
                .send(newParticipacion);
                newParticipacion = res.body;
            expect(res.status).toBe(201);  // Verifica que la respuesta tiene un status 201 (Created)
            expect(res.body).toHaveProperty("idParticipacion");  // Verifica que el cuerpo de la respuesta tiene una propiedad "idParticipacion"
            expect(res.body.posicion).toBe(newParticipacion.posicion);  // Verifica que la propiedad "posicion" del cuerpo de la respuesta es igual a 100
        });
    });

    // Test para el endpoint GET /participaciones/:id
    describe("GET /participaciones/:id", () => {
        it("should return a specific participacion", async () => {
        // Supongamos que aquí obtenemos el ID de un participacion existente
            const existingParticipacionId = 1;
            const res = await request(app).get(`/participaciones/${existingParticipacionId}`);
            expect(res.status).toBe(200);  // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toHaveProperty("idParticipacion", existingParticipacionId); // Verifica que el cuerpo de la respuesta tiene una propiedad "idParticipacion" igual a 1
            expect(res.body).toHaveProperty("idPiloto");
        });

        it("should return 404 if participacion does not exist", async () => {
            const nonExistingParticipacionId = 9999;
            const res = await request(app).get(`/participaciones/${nonExistingParticipacionId}`);
            expect(res.status).toBe(404); // Verifica que la respuesta tiene un status 404 (Not Found)
        });
    });

    // Test para el endpoint PUT /participaciones/:id
    describe("PUT /participaciones/:id", () => {
        it("should update a specific participacion", async () => {
        // Supongamos que aquí obtenemos el ID de un participacion existente
            const newParticipacion = await request(app).get(`/participaciones/${idPut}`)
            const existingParticipacionId = newParticipacion.body.idParticipacion;
            const updatedParticipacionData = { posicion: 1 };
            const res = await request(app)
                .put(`/participaciones/${existingParticipacionId}`)
                .send(updatedParticipacionData);
            expect(res.status).toBe(204); // Verifica que la respuesta tiene un status 204 (No Content)
        });
    });

    // Test para el endpoint DELETE /participaciones/:id
    describe("DELETE /participaciones/:id", () => {
        it("should delete a specific participacion", async () => {
        // Supongamos que aquí obtenemos el ID de un participacion existente
            const newParticipacion = await request(app).get(`/participaciones/${idDelet}`)
            const existingParticipacionId = newParticipacion.body.idParticipacion;
            console.log(newParticipacion.body);
            const res = await request(app).delete(`/participaciones/${existingParticipacionId}`);
            expect(res.status).toBe(204);
        });
    });
});


