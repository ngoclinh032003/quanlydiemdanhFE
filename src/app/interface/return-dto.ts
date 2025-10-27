export interface ReturnDto {
  id?: number;
  traceNumber?: string;  //de11
  functionCode?: string;
  srvGroupCode?: string;
  transCate?: string;
  channelId?: string;
  serviceCode?: string;
  customerCode?: string;
  xrefCode?: string;

  orgSenderRefId?: string;
  orgTransId?: string;
  transDt?: string;
  amount?: string;
  currency?: string;
  description?: string;
  senderRefId?: string;
  transId?: string;
  errCode?: string;
  caseId?: string;
  createdOn?: Date;
  createdBy?: string;
  updatedOn?: Date;
  updatedBy?: string;
  approvedOn?: Date;
  approvedBy?: string;
  reason?: string;
  approveSts?: string;
  returnType?: string;
  coreRef?: string;
  resultReturn?: string;
}
