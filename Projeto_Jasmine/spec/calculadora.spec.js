
describe("Teste Calculadora", function(){

    it("Somas válidas", function(){
        expect(soma(1,2)).toBe(3);
        expect(soma(9,9)).toBe(18);
    });

    it("Subtração válida", function(){
        expect(subtracao(10,5)).toBe(5);
    });

    it("Multiplicação válida", function(){
        expect(multiplicacao(4,3)).toBe(12);
    });

    it("Divisão válida", function(){
        expect(divisao(10,2)).toBe(5);
    });

});
