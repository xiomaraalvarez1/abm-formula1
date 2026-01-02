import request from "supertest";
import app from "../app.js";

const idPut = 9
const idDelet = 10

describe("Roles Endpoints", () => {
    // Test para el endpoint GET /roles
    describe("GET /roles", () => {
        test("should return all roles", async () => {
            const res = await request(app).get("/roles");
            expect(res.status).toBe(200); // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toBeInstanceOf(Array);  // Verifica que el cuerpo de la respuesta es un array
        });
    });

    // Test para el endpoint POST /roles
    describe("POST /roles", () => {
        it("should create a new rol", async () => {
            let newRol = { nombre: "Nuevo Rol" };
            const res = await request(app)
                .post("/roles")
                .send(newRol);
                newRol = res.body;
            expect(res.status).toBe(201);  // Verifica que la respuesta tiene un status 201 (Created)
            expect(res.body).toHaveProperty("idRol");  // Verifica que el cuerpo de la respuesta tiene una propiedad "idRol"
            expect(res.body.nombre).toBe(newRol.nombre);  // Verifica que la propiedad "nombre" del cuerpo de la respuesta es igual a "Nuevo Rol"
        });
    });

    // Test para el endpoint GET /roles/:id
    describe("GET /roles/:id", () => {
        it("should return a specific rol", async () => {
        // Supongamos que aquí obtenemos el ID de un rol existente
            const existingRolId = 1;
            const res = await request(app).get(`/roles/${existingRolId}`);
            expect(res.status).toBe(200);  // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toHaveProperty("idRol", existingRolId); // Verifica que el cuerpo de la respuesta tiene una propiedad "idRol" igual a 1
            expect(res.body).toHaveProperty("nombre");
        });

        it("should return 404 if rol does not exist", async () => {
            const nonExistingRolId = 9999;
            const res = await request(app).get(`/roles/${nonExistingRolId}`);
            expect(res.status).toBe(404); // Verifica que la respuesta tiene un status 404 (Not Found)
        });
    });

    // Test para el endpoint PUT /roles/:id
    describe("PUT /roles/:id", () => {
        it("should update a specific rol", async () => {
        // Supongamos que aquí obtenemos el ID de un rol existente
            const newRol = await request(app).get(`/roles/${idPut}`)
            const existingRolId = newRol.body.idRol;
            const updatedRolData = { nombre: "Nuevo Nombre" };
            const res = await request(app)
                .put(`/roles/${existingRolId}`)
                .send(updatedRolData);
            expect(res.status).toBe(204); // Verifica que la respuesta tiene un status 204 (No Content)
        });
    });

    // Test para el endpoint DELETE /roles/:id
    describe("DELETE /roles/:id", () => {
        it("should delete a specific rol", async () => {
        // Supongamos que aquí obtenemos el ID de un rol existente
            const newRol = await request(app).get(`/roles/${idDelet}`)
            const existingRolId = newRol.body.idRol;
            console.log(newRol.body);
            const res = await request(app).delete(`/roles/${existingRolId}`);
            expect(res.status).toBe(204);
        });
    });
});


