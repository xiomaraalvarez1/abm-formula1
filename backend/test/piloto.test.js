import request from "supertest";
import app from "../app.js";

const idPut = 9
const idDelet = 11

describe("Pilotos Endpoints", () => {
    // Test para el endpoint GET /pilotos
    describe("GET /pilotos", () => {
        test("should return all pilotos", async () => {
            const res = await request(app).get("/pilotos");
            expect(res.status).toBe(200); // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toBeInstanceOf(Array);  // Verifica que el cuerpo de la respuesta es un array
        });
    });

    // Test para el endpoint POST /pilotos
    describe("POST /pilotos", () => {
        it("should create a new piloto", async () => {
            let newPiloto = { nombre: "Nuevo Piloto" };
            const res = await request(app)
                .post("/pilotos")
                .send(newPiloto);
                newPiloto = res.body;
            expect(res.status).toBe(201);  // Verifica que la respuesta tiene un status 201 (Created)
            expect(res.body).toHaveProperty("idPiloto");  // Verifica que el cuerpo de la respuesta tiene una propiedad "idPiloto"
            expect(res.body.nombre).toBe(newPiloto.nombre);  // Verifica que la propiedad "nombre" del cuerpo de la respuesta es igual a "Nuevo Piloto"
        });
    });

    // Test para el endpoint GET /pilotos/:id
    describe("GET /pilotos/:id", () => {
        it("should return a specific piloto", async () => {
        // Supongamos que aquí obtenemos el ID de un piloto existente
            const existingPilotoId = 1;
            const res = await request(app).get(`/pilotos/${existingPilotoId}`);
            expect(res.status).toBe(200);  // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toHaveProperty("idPiloto", existingPilotoId); // Verifica que el cuerpo de la respuesta tiene una propiedad "idPiloto" igual a 1
            expect(res.body).toHaveProperty("nombre");
        });

        it("should return 404 if piloto does not exist", async () => {
            const nonExistingPilotoId = 9999;
            const res = await request(app).get(`/pilotos/${nonExistingPilotoId}`);
            expect(res.status).toBe(404); // Verifica que la respuesta tiene un status 404 (Not Found)
        });
    });

    // Test para el endpoint PUT /pilotos/:id
    describe("PUT /pilotos/:id", () => {
        it("should update a specific piloto", async () => {
        // Supongamos que aquí obtenemos el ID de un piloto existente
            const newPiloto = await request(app).get(`/pilotos/${idPut}`)
            const existingPilotoId = newPiloto.body.idPiloto;
            const updatedPilotoData = { nombre: "Nuevo Nombre" };
            const res = await request(app)
                .put(`/pilotos/${existingPilotoId}`)
                .send(updatedPilotoData);
            expect(res.status).toBe(204); // Verifica que la respuesta tiene un status 204 (No Content)
        });
    });

    // Test para el endpoint DELETE /pilotos/:id
    describe("DELETE /pilotos/:id", () => {
        it("should delete a specific equipo", async () => {
        // Supongamos que aquí obtenemos el ID de un equipo existente
            const newPiloto = await request(app).get(`/pilotos/${idDelet}`)
            const existingPilotoId = newPiloto.body.idPiloto;
            console.log(newPiloto.body);
            const res = await request(app).delete(`/pilotos/${existingPilotoId}`);
            expect(res.status).toBe(204);
        });
    });
});


