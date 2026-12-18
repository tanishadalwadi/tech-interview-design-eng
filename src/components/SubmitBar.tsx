type SubmitBarProps = {
  disabled: boolean;
  onSubmit: () => void;
};

export function SubmitBar({ disabled, onSubmit }: SubmitBarProps) {
  return (
    <footer>
      <button type="button" disabled={disabled} onClick={onSubmit}>
        Submit review
      </button>
    </footer>
  );
}
