import type { InvestmentParams, InvestmentResult } from './types.js';

export function calculateCompoundInterest(params: InvestmentParams): InvestmentResult {
    const { principal, monthlyContribution, annualInterestRate, years } = params;
    const months = years * 12;
    // Converte a taxa anual para mensal
    const monthlyInterestRate = (annualInterestRate / 100) / 12;

    let balance = principal;
    let totalInvested = principal;

    for (let i = 0; i < months; i++) {
        balance += monthlyContribution;
        totalInvested += monthlyContribution;
        balance += balance * monthlyInterestRate;
    }

    return {
        totalInvested: Number(totalInvested.toFixed(2)),
        totalInterest: Number((balance - totalInvested).toFixed(2)),
        finalBalance: Number(balance.toFixed(2))
    };
}