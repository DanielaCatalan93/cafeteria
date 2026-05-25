const request = require("supertest");
const server = require("../index");
const cafes = require("../cafes.json")

describe("Operaciones CRUD de cafes", () => {

    it("Obteniendo un status 200 y una array con al menos 1 objeto", async ()=>{
        const response = await request(server).get("/cafes").send();
        const {body, statusCode} = response
        expect(statusCode).toBe(200)
        expect(Array.isArray(body)).toBe(true)
        expect(body.length).toBeGreaterThan(0);
        expect(typeof body[0]).toBe("object");
    });


    it("obteniendo un 404 al eliminar cafe con id inexistente", async()=>{
        const jwt = "token"
        const idProductoAEliminar = cafes.length + 1
        const {statusCode} = await request(server)
              .delete (`/cafes/${idProductoAEliminar}`)
              .set("Authorization", jwt)
              .send()
        expect(statusCode).toBe(404)
    })

    it("Se agrega un nuevo cafe y devuelve un codigo 201", async()=>{
        
        const nuevoCafe = {
            id:14,
            nombre: "chai latte"
        }

        const response = await request(server).post("/cafes").send(nuevoCafe)
        const {body, statusCode} = response
        const cafeAgregado = body.find(cafe =>cafe.id === nuevoCafe.id)

        expect(statusCode).toBe(201)
        expect(cafeAgregado).toBeDefined()
        expect(cafeAgregado).toMatchObject(nuevoCafe)

    })

    it("Se devuelve un status 400 si intentas actualizar un cafe enviando un id diferente al del payload", async()=>{
        const jwt = "token"
        const idParaActualizar = 2
        const cafePayload = {
            id:4,
            nombre: "Descafeinado"
        }
        const {statusCode} = await request(server)
                         .put(`/cafes/${idParaActualizar}`)
                         .set("Authorization", jwt)
                         .send(cafePayload)
        expect(statusCode).toBe(400)
    })
});

