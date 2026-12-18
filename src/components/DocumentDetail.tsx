import type { ExtractedField } from "../types";
import { FieldRow } from "./FieldRow";

type DocumentDetailProps = {
  document: any;
  onAccept: (fieldId: string) => void;
  onEdit: (fieldId: string) => void;
  onReject: (fieldId: string) => void;
};

export function DocumentDetail({ document, onAccept, onEdit, onReject }: DocumentDetailProps) {
  return (
    <section aria-labelledby="document-detail-heading">
      <h2 id="document-detail-heading">{document.borrower}</h2>
      <p>
        {document.type}
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Field</th>
            <th scope="col">Value</th>
            <th scope="col">Confidence</th>
            <th scope="col">Source</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {document.fields.map((field: ExtractedField) => (
            <FieldRow
              key={field.id}
              field={field}
              onAccept={() => onAccept(field.id)}
              onEdit={() => onEdit(field.id)}
              onReject={() => onReject(field.id)}
            />
          ))}
        </tbody>
      </table>
    </section>
  );
}
