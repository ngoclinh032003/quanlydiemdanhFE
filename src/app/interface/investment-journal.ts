export interface InvestmentJournal {
  id?: number;
  stockCode: string;
  tradeDate: string;
  buyPrice: number;
  quantity: number;
  reason: string;
  emotion: string;
  target: string;
  sellPrice?: number;
  createdBy?: string;
  createdDate?: string;
}