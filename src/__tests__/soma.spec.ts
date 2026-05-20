import { test, expect, describe } from "vitest";
import { soma, subtracao } from "../Calculadora";

describe("teste para a calculadora", () => {
    test("verificar se a soma de 2 e 3 é igual a 5", () => {
        const result = soma(2, 3);

        expect(result).toBe(5);
    });


    test("verificar se a subtração de 2 e 3 é igual a -1", () => {
        const result = subtracao(2, 3);

        expect(result).toBe(-1);
    });
});

