import request from "supertest";
import app from "../app.js";

const idPut = 9
const idDelet = 10


describe("Contratos Endpoints", () => {
    // Test para el endpoint GET /contratos
    describe("GET /contratos", () => {
        test("should return all contratos", async () => {
            const res = await request(app).get("/contratos");
            expect(res.status).toBe(200); // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toBeInstanceOf(Array);  // Verifica que el cuerpo de la respuesta es un array
        });
    });

    // Test para el endpoint POST /contratos
    describe("POST /contratos", () => {
        it("should create a new contrato", async () => {
            let newContrato = { fechaInicio: "2024-01-01T10:00:00Z", idEquipo: 1, idPiloto: 2 };
            const res = await request(app)
                .post("/contratos")
                .send(newContrato);
                newContrato = res.body;
            expect(res.status).toBe(201);  // Verifica que la respuesta tiene un status 201 (Created)
            expect(res.body).toHaveProperty("idContrato");  // Verifica que el cuerpo de la respuesta tiene una propiedad "idContrato"
            expect(res.body.fechaInicio).toBe(newContrato.fechaInicio);  // Verifica que la propiedad "fechaInicio" del cuerpo de la respuesta es igual a "2024-01-01T10:00:00Z"
        });
    });

    // Test para el endpoint GET /contratos/:id
    describe("GET /contratos/:id", () => {
        it("should return a specific contrato", async () => {
        // Supongamos que aquí obtenemos el ID de un contrato existente
            const existingContratoId = 1;
            const res = await request(app).get(`/contratos/${existingContratoId}`);
            expect(res.status).toBe(200);  // Verifica que la respuesta tiene un status 200 (OK)
            expect(res.body).toHaveProperty("idContrato", existingContratoId); // Verifica que el cuerpo de la respuesta tiene una propiedad "idContrato" igual a 1
            expect(res.body).toHaveProperty("idContrato");
        });

        it("should return 404 if contrato does not exist", async () => {
            const nonExistingContratoId = 9999;
            const res = await request(app).get(`/contratos/${nonExistingContratoId}`);
            expect(res.status).toBe(404); // Verifica que la respuesta tiene un status 404 (Not Found)
        });
    });

    // Test para el endpoint PUT /contratos/:id
    describe("PUT /contratos/:id", () => {
        it("should update a specific contrato", async () => {
        // Supongamos que aquí obtenemos el ID de un contrato existente
            const newContrato = await request(app).get(`/contratos/${idPut}`)    
            const existingContratoId = newContrato.body.idContrato;
            const updatedContratoData = { fechaInicio: "2024-12-12T10:00:00Z" };
            const res = await request(app)
                .put(`/contratos/${existingContratoId}`)
                .send(updatedContratoData);
            expect(res.status).toBe(204); // Verifica que la respuesta tiene un status 204 (No Content)
        });
    });

    // Test para el endpoint DELETE /contratos/:id
    describe("DELETE /contratos/:id", () => {
        it("should delete a specific contrato", async () => {
        // Supongamos que aquí obtenemos el ID de un contrato existente
            const newContrato = await request(app).get(`/contratos/${idDelet}`)
            const existingContratoId = newContrato.body.idContrato;
            console.log(newContrato.body);
            const res = await request(app).delete(`/contratos/${existingContratoId}`);
            expect(res.status).toBe(204);
        });
    });
});



