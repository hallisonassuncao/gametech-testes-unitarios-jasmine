
describe("Teste de validação - Maior Idade", function(){

    it("Validação Maior idade", function(){
        expect(maioridade(18)).toBe('Maior Idade');
    });

});

describe("Teste de validação - Menor de Idade", function(){

    it("Validação Menor Idade", function(){
        expect(maioridade(10)).toBe('Menor Idade');
    });

});

describe("Teste de validação - Acima de 18 anos", function(){

    it("Validação de 20 anos", function(){
        expect(maioridade(20)).toBe('Maior Idade');
    });

});

describe("Teste de validação - Idade Inválida", function(){

    it("Validação de idade zero", function(){
        expect(maioridade(0)).toBe('Idade Inválida');
    });

});
