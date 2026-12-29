const POSTAL_CODE = /^\d{4,}(-\d{4})?$/;

export function formatRequestLocation(text: string | null | undefined): string {
  const parts = (text ?? '')
    .split(',')
    .map((part) => part.trim())
    .filter((part) => part !== '' && !POSTAL_CODE.test(part));
  return parts
    .filter(
      (part, index) =>
        parts.findIndex((other) => other.toLowerCase() === part.toLowerCase()) === index,
    )
    .join(', ');
}
