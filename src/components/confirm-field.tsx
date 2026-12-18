export function ConfirmField({ text }: { text: string }) {
  return (
    <label className="confirm">
      <input type="checkbox" name="confirmed" required />
      {text}
    </label>
  );
}
