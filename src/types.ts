export type ExtractedField = {
  id: string;
  label: string;
  value: string;
  confidence: number;
  source: string;
};

export type LoanDocument = {
  id: string;
  borrower: string;
  type: string;
  uploadedAt: string;
  fields: ExtractedField[];
};

export type DocumentsResponse = LoanDocument[];
