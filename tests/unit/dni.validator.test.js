// Tests unitarios de isValidDni (regla 1).
// Los casos están en la Tabla 4 del enunciado. Es una función pura: misma entrada, mismo resultado. No necesita mocks.

const isValidDni = require("../../src/utils/dni.validator");

describe("isValidDni", () => {

    test ("Valid dni returns true",() =>{
        const dni = "12345678Z";
        const res = isValidDni(dni);
        expect (res).toBe (true);
    }),

    test ("Valid dni returns true",() =>{
        const dni = "87654321X";
        const res = isValidDni(dni);
        expect (res).toBe (true);
    }),
    test ("Valid dni returns true",() =>{
        const dni = "00000000T";
        const res = isValidDni(dni);
        expect (res).toBe (true);
    }),

    test ("Valid dni returns true",() =>{
        const dni = "12345678z";
        const res = isValidDni(dni);
        expect (res).toBe (true);
    }),


    test ("Valid dni returns false",() =>{
        const dni = "12345678A";
        const res = isValidDni(dni);
        expect (res).toBe (false);
    }),

    test ("Valid dni returns false",() =>{
        const dni = "1234567Z";
        const res = isValidDni(dni);
        expect (res).toBe (false);
    }),

    test ("Valid dni returns false",() =>{
        const dni = "123456789Z";
        const res = isValidDni(dni);
        expect (res).toBe (false);
    }),


    test ("Valid dni returns false",() =>{
        const dni = "12345678";
        const res = isValidDni(dni);
        expect (res).toBe (false);
    }),


    test ("Valid dni returns false",() =>{
        const dni = "null";
        const res = isValidDni(dni);
        expect (res).toBe (false);
    }),


    test ("Valid dni returns false",() =>{
        const dni = "undefined";
        const res = isValidDni(dni);
        expect (res).toBe (false);
    })
});
