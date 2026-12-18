import type { LoanDocument } from "../types";

type DocumentListProps = {
  documents: LoanDocument[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

export function DocumentList({ documents, selectedId, onSelect }: DocumentListProps) {
  return (
    <nav aria-label="Documents">
      <h2>Documents</h2>
      <ul>
        {documents.map((doc) => (
          <li key={doc.id}>
            <button
              type="button"
              aria-current={doc.id === selectedId ? "true" : undefined}
              onClick={() => onSelect(doc.id)}
            >
              {doc.borrower}
            </button>{" "}
            <small>
              {doc.type}
            </small>
          </li>
        ))}
      </ul>
    </nav>
  );
}
