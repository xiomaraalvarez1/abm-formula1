import request from "supertest";
import app from "../app.js";

const idPut = 15
const idDelet = 14

describe("GranPremios Endpoints", () => {
    // Test para el endpoint GET /granPremios
    describe("GET /granPremios", () => {
        test("should return all granPremios", async () => {
            const res = await request(app).get("/granPremios");
            expect(res.status).toBe(200); // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toBeInstanceOf(Array);  // Verifica que el cuerpo de la respuesta es un array
        });
    });

    // Test para el endpoint POST /granPremios
    describe("POST /granPremios", () => {
        it("should create a new gran premio", async () => {
            let newGranPremio = { nombre: "Nuevo Gran Premio" };
            const res = await request(app)
                .post("/granPremios")
                .send(newGranPremio);
                newGranPremio = res.body;
            expect(res.status).toBe(201);  // Verifica que la respuesta tiene un status 201 (Created)
            expect(res.body).toHaveProperty("idGP");  // Verifica que el cuerpo de la respuesta tiene una propiedad "idGP"
            expect(res.body.nombre).toBe(newGranPremio.nombre);  // Verifica que la propiedad "nombre" del cuerpo de la respuesta es igual a "Nuevo Gran Premio"
        });
    });

    // Test para el endpoint GET /granPremios/:id
    describe("GET /granPremios/:id", () => {
        it("should return a specific gran premio", async () => {
        // Supongamos que aquí obtenemos el ID de un gran premio existente
            const existingGranPremioId = 1;
            const res = await request(app).get(`/granPremios/${existingGranPremioId}`);
            expect(res.status).toBe(200);  // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toHaveProperty("idGP", existingGranPremioId); // Verifica que el cuerpo de la respuesta tiene una propiedad "idGP" igual a 1
            expect(res.body).toHaveProperty("nombre");
        });

        it("should return 404 if gran premio does not exist", async () => {
            const nonExistingGranPremioId = 9999;
            const res = await request(app).get(`/granPremios/${nonExistingGranPremioId}`);
            expect(res.status).toBe(404); // Verifica que la respuesta tiene un status 404 (Not Found)
        });
    });

    // Test para el endpoint PUT /granPremios/:id
    describe("PUT /granPremios/:id", () => {
        it("should update a specific gran premio", async () => {
        // Supongamos que aquí obtenemos el ID de un gran premio existente
            const newGranPremio = await request(app).get(`/granPremios/${idPut}`)
            const existingGranPremioId = newGranPremio.body.idGP;
            const updatedGranPremioData = { nombre: "Nuevo Nombre" };
            const res = await request(app)
                .put(`/granPremios/${existingGranPremioId}`)
                .send(updatedGranPremioData);
            expect(res.status).toBe(204); // Verifica que la respuesta tiene un status 204 (No Content)
        });
    });

    // Test para el endpoint DELETE /granPremios/:id
    describe("DELETE /granPremios/:id", () => {
        it("should delete a specific gran premio", async () => {
        // Supongamos que aquí obtenemos el ID de un gran premio existente
            const newGranPremio = await request(app).get(`/granPremios/${idDelet}`)
            const existingGranPremioId = newGranPremio.body.idGP;
            console.log(newGranPremio.body);
            const res = await request(app).delete(`/granPremios/${existingGranPremioId}`);
            expect(res.status).toBe(204);
        });
    });
});


