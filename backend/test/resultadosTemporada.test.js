import request from "supertest";
import app from "../app.js";

const idPut = 9
const idDelet = 10

describe("Temporadas Endpoints", () => {
    // Test para el endpoint GET /resultadosTemporada
    describe("GET /resultadosTemporadas", () => {
        test("should return all temporadas", async () => {
            const res = await request(app).get("/resultadosTemporadas");
            expect(res.status).toBe(200); // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toBeInstanceOf(Array);  // Verifica que el cuerpo de la respuesta es un array
        });
    });

    // Test para el endpoint POST /resultadosTemporada
    describe("POST /resultadosTemporadas", () => {
        it("should create a new temporada", async () => {
            let newTemporada = { puntosTotales: 100, idPiloto: 1, idTemporada: 1 };
            const res = await request(app)
                .post("/resultadosTemporadas")
                .send(newTemporada);
                newTemporada = res.body;
            expect(res.status).toBe(201);  // Verifica que la respuesta tiene un status 201 (Created)
            expect(res.body).toHaveProperty("idResultados");  // Verifica que el cuerpo de la respuesta tiene una propiedad "idResultados"
            expect(res.body.puntosTotales).toBe(newTemporada.puntosTotales);  // Verifica que la propiedad "puntosTotales" del cuerpo de la respuesta es igual a 100
        });
    });

    // Test para el endpoint GET /resultadosTemporada/:id
    describe("GET /resultadosTemporadas/:id", () => {
        it("should return a specific temporada", async () => {
        // Supongamos que aquí obtenemos el ID de un temporada existente
            const existingTemporadaId = 1;
            const res = await request(app).get(`/resultadosTemporadas/${existingTemporadaId}`);
            expect(res.status).toBe(200);  // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toHaveProperty("idResultados", existingTemporadaId); // Verifica que el cuerpo de la respuesta tiene una propiedad "idResultados" igual a 1
            expect(res.body).toHaveProperty("idResultados");
        });

        it("should return 404 if temporada does not exist", async () => {
            const nonExistingTemporadaId = 9999;
            const res = await request(app).get(`/resultadosTemporadas/${nonExistingTemporadaId}`);
            expect(res.status).toBe(404); // Verifica que la respuesta tiene un status 404 (Not Found)
        });
    });

    // Test para el endpoint PUT /resultadosTemporada/:id
    describe("PUT /resultadosTemporadas/:id", () => {
        it("should update a specific temporada", async () => {
        // Supongamos que aquí obtenemos el ID de un temporada existente
            const newTemporada = await request(app).get(`/resultadosTemporadas/${idPut}`)
            const existingTemporadaId = newTemporada.body.idResultados;
            const updatedTemporadaData = { puntosTotales: 900 };
            const res = await request(app)
                .put(`/resultadosTemporadas/${existingTemporadaId}`)
                .send(updatedTemporadaData);
            expect(res.status).toBe(204); // Verifica que la respuesta tiene un status 204 (No Content)
        });
    });

    // Test para el endpoint DELETE /resultadosTemporada/:id
    describe("DELETE /resultadosTemporadas/:id", () => {
        it("should delete a specific temporada", async () => {
        // Supongamos que aquí obtenemos el ID de un temporada existente
            const newTemporada = await request(app).get(`/resultadosTemporadas/${idDelet}`)
            const existingTemporadaId = newTemporada.body.idResultados;
            console.log(newTemporada.body);
            const res = await request(app).delete(`/resultadosTemporadas/${existingTemporadaId}`);
            expect(res.status).toBe(204);
        });
    });
});


