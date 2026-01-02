import request from "supertest";
import app from "../app.js";

const idPut = 9
const idDelet = 10

describe("Automoviles Endpoints", () => {
    // Test para el endpoint GET /automoviles
    describe("GET /automoviles", () => {
        test("should return all automoviles", async () => {
            const res = await request(app).get("/automoviles");
            expect(res.status).toBe(200); // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toBeInstanceOf(Array);  // Verifica que el cuerpo de la respuesta es un array
        });
    });

    // Test para el endpoint POST /automoviles
    describe("POST /automoviles", () => {
        it("should create a new automovil", async () => {
            let newAutomovil = { modelo: "Nuevo Modelo de Automovil", idEquipo: 1};
            const res = await request(app)
                .post("/automoviles")
                .send(newAutomovil);
                newAutomovil = res.body;
            expect(res.status).toBe(201);  // Verifica que la respuesta tiene un status 201 (Created)
            expect(res.body).toHaveProperty("idAutomovil");  // Verifica que el cuerpo de la respuesta tiene una propiedad "idAutomovil"
            expect(res.body.modelo).toBe(newAutomovil.modelo);  // Verifica que la propiedad "modelo" del cuerpo de la respuesta es igual a "Nuevo Modelo de Automovil"
        });
    });

    // Test para el endpoint GET /automoviles/:id
    describe("GET /automoviles/:id", () => {
        it("should return a specific automovil", async () => {
        // Supongamos que aquí obtenemos el ID de un automovil existente
            const existingAutomovilId = 1;
            const res = await request(app).get(`/automoviles/${existingAutomovilId}`);
            expect(res.status).toBe(200);  // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toHaveProperty("idAutomovil", existingAutomovilId); // Verifica que el cuerpo de la respuesta tiene una propiedad "idAutomovil" igual a 1
            expect(res.body).toHaveProperty("modelo");
        });

        it("should return 404 if automovil does not exist", async () => {
            const nonExistingAutomovilId = 9999;
            const res = await request(app).get(`/automoviles/${nonExistingAutomovilId}`);
            expect(res.status).toBe(404); // Verifica que la respuesta tiene un status 404 (Not Found)
        });
    });

    // Test para el endpoint PUT /automoviles/:id
    describe("PUT /automoviles/:id", () => {
        it("should update a specific automovil", async () => {
        // Supongamos que aquí obtenemos el ID de un automovil existente
            const newAutomovil = await request(app).get(`/automoviles/${idPut}`)
            const existingAutomovilId = newAutomovil.body.idAutomovil;
            const updatedAutomovilData = { modelo: "Nuevo Modelo de Automovil" };
            const res = await request(app)
                .put(`/automoviles/${existingAutomovilId}`)
                .send(updatedAutomovilData);
            expect(res.status).toBe(204); // Verifica que la respuesta tiene un status 204 (No Content)
        });
    });

    // Test para el endpoint DELETE /automoviles/:id
    describe("DELETE /automoviles/:id", () => {
        it("should delete a specific automovil", async () => {
        // Supongamos que aquí obtenemos el ID de un automovil existente
            const newAutomovil = await request(app).get(`/automoviles/${idDelet}`)
            const existingAutomovilId = newAutomovil.body.idAutomovil;
            console.log(newAutomovil.body)
            const res = await request(app).delete(`/automoviles/${existingAutomovilId}`);
            expect(res.status).toBe(204);
        });
    });
});
