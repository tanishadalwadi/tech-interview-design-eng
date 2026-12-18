import type { ExtractedField } from "../types";

type FieldRowProps = {
  field: ExtractedField;
  onAccept: () => void;
  onEdit: () => void;
  onReject: () => void;
};

export function FieldRow({ field, onAccept, onEdit, onReject }: FieldRowProps) {
  return (
    <tr>
      <th scope="row">{field.label}</th>
      <td>{field.value}</td>
      <td>{field.confidence}</td>
      <td>{field.source}</td>
      <td>
        <button type="button" onClick={onAccept}>
          Accept
        </button>{" "}
        <button type="button" onClick={onEdit}>
          Edit
        </button>{" "}
        <button type="button" onClick={onReject}>
          Reject
        </button>
      </td>
    </tr>
  );
}
