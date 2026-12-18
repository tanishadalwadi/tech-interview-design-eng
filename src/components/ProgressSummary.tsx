type ProgressSummaryProps = {
  reviewed: number;
  total: number;
};

export function ProgressSummary({ reviewed, total }: ProgressSummaryProps) {
  return (
    <p role="status">
      {reviewed} of {total} reviewed
    </p>
  );
}
