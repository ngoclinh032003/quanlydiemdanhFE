import { DisputeAttach } from "../models/dispute-attach";

export interface DisputeDto {
  id?: number;
  transId?: number;
  orgSenderRefId?: string;
  transInOut?: string;
  dispType?: string;
  dispStatus?: string;
  debitAcctMember?: string;
  dbAcctNo?: string;
  dbAcctName?: string;
  creditAcctMember?: string;
  crAcctNo?: string;
  crAcctName?: string;
  amount?: string;
  ccy?: string;
  approveSts?: string;
  dispDescription?: string;
  reason?: string;
  createdOn?: Date;
  createdBy?: string;
  updatedOn?: Date;
  updatedBy?: string;
  approvedOn?: Date;
  approvedBy?: string;
  coreRef?: string;
  stmtDt?: string;
  hasAttach?: string;
  attchmentInfo?: Array<DisputeAttach>;

//unused attribute from previous model
  channelId?: string;
  transCate?: string;
  orgTransId?: string;
  customerCode?: string;
  xrefId?: string;
  caseId?: string;
  isRoot?: string;
  transDispId?: string;
  isExpire?: string;
  serviceCode?: string;
	clarDispType?: string;
	transDt?: string;
	dispTypeName?: string;
	traceNumber?: string; //xrefCode
	functionCode?: string;
	assignDateTime?: string;
	orgCrdDateTime?: string;
	dispAmt?: string;
	dispCurrency?: string;
	rtnSttlmSmt?: string;
}
