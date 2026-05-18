import { calculateCompoundInterest } from './calculator.js';
import type { InvestmentParams } from './types.js';

const myInvestment: InvestmentParams = {
    principal: 1000,          // Valor inicial investido
    monthlyContribution: 500, // Aporte mensal
    annualInterestRate: 10.5, // Taxa de juros anual (ex: aproximação da Selic atual)
    years: 5                  // Tempo de investimento em anos
};

const result = calculateCompoundInterest(myInvestment);

console.log("=== Resultado da Simulação ===");
console.log(`Total Investido: R$ ${result.totalInvested.toFixed(2)}`);
console.log(`Total em Juros: R$ ${result.totalInterest.toFixed(2)}`);
console.log(`Saldo Final: R$ ${result.finalBalance.toFixed(2)}`);