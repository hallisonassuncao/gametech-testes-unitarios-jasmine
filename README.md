
# 🎮 GameTech — Testes Unitários com Jasmine

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Jasmine](https://img.shields.io/badge/Jasmine-8A4182?style=for-the-badge&logo=jasmine&logoColor=white)
![VS Code](https://img.shields.io/badge/VS%20Code-007ACC?style=for-the-badge&logo=visualstudiocode&logoColor=white)

![Testes](https://img.shields.io/badge/Testes-8%20aprovados-brightgreen)
![Falhas](https://img.shields.io/badge/Falhas-0-brightgreen)
![Status](https://img.shields.io/badge/Status-Concluído-success)

---

## 📌 Sobre o Projeto

Projeto desenvolvido durante a formação no SENAI, com foco em testes unitários, validação de regras de negócio e qualidade de software (QA), utilizando o framework Jasmine Standalone.

A aplicação contempla dois módulos:

- 🧮 Calculadora de operações aritméticas.
- 👤 Validação de maioridade.

## 🎯 Objetivos

- Planejar e desenvolver testes unitários.
- Validar funções JavaScript.
- Aplicar técnicas de teste de caixa branca.
- Identificar falhas por meio de testes controlados.
- Documentar os resultados obtidos.
- Garantir o funcionamento das funcionalidades testadas.

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Finalidade |
|---|---|
| HTML5 | Interface de execução dos testes |
| JavaScript | Implementação das funcionalidades |
| Jasmine 5.1.1 | Framework de testes unitários |
| Visual Studio Code | Ambiente de desenvolvimento |
| Git e GitHub | Controle de versão e publicação |

## 📂 Estrutura do Projeto

```text
├── README.md
└── Projeto_Jasmine/
    ├── lib/
    │   └── jasmine-5.1.1/
    ├── spec/
    │   ├── calculadora.spec.js
    │   └── maioridade.spec.js
    ├── src/
    │   ├── calculadora.js
    │   └── maioridade.js
    ├── MIT.LICENSE
    ├── Plano_de_Testes_Manual_SENAI.pdf
    └── SpecRunner.html
```

## 🧪 Casos de Teste

| ID | Funcionalidade | Entrada | Resultado Esperado | Status |
|---|---|---|---|---|
| CT01 | Soma | 1 + 2 e 9 + 9 | 3 e 18 | ✅ |
| CT02 | Subtração | 10 - 5 | 5 | ✅ |
| CT03 | Multiplicação | 4 × 3 | 12 | ✅ |
| CT04 | Divisão | 10 ÷ 2 | 5 | ✅ |
| CT05 | Maioridade | 18 anos | Maior Idade | ✅ |
| CT06 | Menoridade | 10 anos | Menor Idade | ✅ |
| CT07 | Maioridade | 20 anos | Maior Idade | ✅ |
| CT08 | Idade inválida | 0 anos | Idade Inválida | ✅ |

## 🚀 Como Executar

1. Faça o download ou clone o repositório.
2. Acesse a pasta `Projeto_Jasmine`.
3. Abra o arquivo `SpecRunner.html` no navegador.
4. Confira os resultados apresentados pelo Jasmine.

> Não é necessário instalar dependências, utilizar Node.js ou possuir conexão com a internet para executar os testes localmente.

## 📊 Resultados dos Testes

| Indicador | Resultado |
|---|---|
| Testes executados | 8 |
| Testes aprovados | 8 |
| Testes reprovados | 0 |
| Falhas propositais detectadas | 2 |
| Taxa de aprovação final | 100% |

```text
8 specs, 0 failures
```

## 🔍 Simulação de Falhas

Durante o desenvolvimento, foram realizadas duas simulações controladas:

- Alteração proposital do resultado esperado da soma.
- Alteração proposital da entrada no teste de menoridade.

O Jasmine identificou corretamente as duas falhas. Após a restauração dos valores, todos os testes foram aprovados.

## 📄 Documentação

O planejamento, os casos de teste e as evidências de execução estão disponíveis no documento abaixo:

📥 [Acessar Plano de Testes em PDF](./Projeto_Jasmine/Plano_de_Testes_Manual_SENAI.pdf)

## 🏆 Conclusão

O projeto demonstrou a importância dos testes unitários na identificação de falhas, na validação de regras de negócio e na garantia da qualidade de software.

Todos os casos de teste foram aprovados, atingindo 100% de sucesso na execução final.

---

## 👨‍💻 Autor

**Hallison Assunção Costa**

- 🎓 Instituição: SENAI
- 💻 Desenvolvimento de Software
- 📅 Novembro de 2026
- 🔗 [GitHub](https://github.com/hallisonassuncao)

---

<p align="center">
  Desenvolvido com JavaScript e Jasmine 🧪
</p>
