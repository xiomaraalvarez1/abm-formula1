import request from "supertest";
import app from "../app.js";

const idPut = 8
const idDelet = 9

describe("Temporadas Endpoints", () => {
    // Test para el endpoint GET /temporadas
    describe("GET /temporadas", () => {
        test("should return all temporadas", async () => {
            const res = await request(app).get("/temporadas");
            expect(res.status).toBe(200); // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toBeInstanceOf(Array);  // Verifica que el cuerpo de la respuesta es un array
        });
    });

    // Test para el endpoint POST /temporadas
    describe("POST /temporadas", () => {
        it("should create a new temporada", async () => {
            let newTemporada = { anio: 1111 };
            const res = await request(app)
                .post("/temporadas")
                .send(newTemporada);
                newTemporada = res.body;
            expect(res.status).toBe(201);  // Verifica que la respuesta tiene un status 201 (Created)
            expect(res.body).toHaveProperty("idTemporada");  // Verifica que el cuerpo de la respuesta tiene una propiedad "idTemporada"
            expect(res.body.anio).toBe(newTemporada.anio);  // Verifica que la propiedad "anio" del cuerpo de la respuesta es igual a 1111
        });
    });

    // Test para el endpoint GET /temporadas/:id
    describe("GET /temporadas/:id", () => {
        it("should return a specific temporada", async () => {
        // Supongamos que aquí obtenemos el ID de un temporada existente
            const existingTemporadaId = 1;
            const res = await request(app).get(`/temporadas/${existingTemporadaId}`);
            expect(res.status).toBe(200);  // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toHaveProperty("idTemporada", existingTemporadaId); // Verifica que el cuerpo de la respuesta tiene una propiedad "idTemporada" igual a 1
            expect(res.body).toHaveProperty("anio");
        });

        it("should return 404 if temporada does not exist", async () => {
            const nonExistingTemporadaId = 9999;
            const res = await request(app).get(`/temporadas/${nonExistingTemporadaId}`);
            expect(res.status).toBe(404); // Verifica que la respuesta tiene un status 404 (Not Found)
        });
    });

    // Test para el endpoint PUT /temporadas/:id
    describe("PUT /temporadas/:id", () => {
        it("should update a specific temporada", async () => {
        // Supongamos que aquí obtenemos el ID de un temporada existente
            const newTemporada = await request(app).get(`/temporadas/${idPut}`)
            const existingTemporadaId = newTemporada.body.idTemporada;
            const updatedTemporadaData = { anio: 9999 };
            const res = await request(app)
                .put(`/temporadas/${existingTemporadaId}`)
                .send(updatedTemporadaData);
            expect(res.status).toBe(204); // Verifica que la respuesta tiene un status 204 (No Content)
        });
    });

    // Test para el endpoint DELETE /temporadas/:id
    describe("DELETE /temporadas/:id", () => {
        it("should delete a specific temporada", async () => {
        // Supongamos que aquí obtenemos el ID de un temporada existente
            const newTemporada = await request(app).get(`/temporadas/${idDelet}`)
            const existingTemporadaId = newTemporada.body.idTemporada;
            console.log(newTemporada.body);
            const res = await request(app).delete(`/temporadas/${existingTemporadaId}`);
            expect(res.status).toBe(204);
        });
    });
});


