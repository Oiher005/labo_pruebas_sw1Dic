// Tests unitarios de filterByThreshold y allocateSeats (reglas 6 y 7).
// Los casos están en la Tabla 5 del enunciado. Son funciones puras: no necesitan mocks.
const { filterByThreshold, allocateSeats } = require("../../src/utils/dhondt");

describe("D'Hondt", () => {
  test("Partido bajo el umbral", () => {
    const result = filterByThreshold({ chatgpt: 98, latxa: 2 }, 0, 3);
    expect(result).toEqual(["chatgpt"])
  }),

  test("Partido bajo el umbral", () => {
    const result = filterByThreshold({ chatgpt: 97, latxa: 3 }, 0, 3);
    expect(result).toEqual(["chatgpt","latxa"])
  }),

  test("Partido bajo el umbral", () => {
    const result = filterByThreshold({ chatgpt: 60, latxa: 2}, 38, 3);
    expect(result).toEqual(["chatgpt"])
  }),

  test("Partido bajo el umbral", () => {
    const result = filterByThreshold({}, 0, 3);
    expect(result).toEqual([])
  }),

  test("Partido bajo el umbral", () => {
    const result = allocateSeats({}, 0, 7, 3);
    expect(result).toEqual({})
  }),

  test("Partido bajo el umbral", () => {
    const result = allocateSeats({ chatgpt: 100, latxa: 50}, 0, 3, 3);
    expect(result).toEqual({ chatgpt: 2, latxa: 1 })
  }),

  test("Partido bajo el umbral", () => {
    const result = allocateSeats({ gemini: 10, claude: 10 },0, 1, 3);
    expect(result).toEqual({ gemini: 0, claude: 1 })
  }),

  test("Partido bajo el umbral", () => {
    const result = allocateSeats({ chatgpt: 40, claude: 25,deepseek: 20, gemini: 10, latxa: 5 }, 0,7, 3);
    expect(result).toEqual({ chatgpt: 4, claude: 2,deepseek: 1, gemini: 0,latxa: 0 })
  })



});
