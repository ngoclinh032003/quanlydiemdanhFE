export interface InvestmentEntry {
    id: number;
    stockCode: string;
    tradeDate: Date;
    buyPrice: number;
    quantity: number;
    reason: string;
    emotion: string;
    target: string;
    sellPrice?: number; // Optional for performance calc
}