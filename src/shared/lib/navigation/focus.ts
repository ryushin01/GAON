type FocusOptions = { preventScroll?: boolean };
type Focusable = { focus: (options?: FocusOptions) => void };

function isFocusable(node: unknown): node is Focusable {
  return typeof node === 'object' && node !== null && 'focus' in node && typeof node.focus === 'function';
}

export function focusNode(node: unknown, options?: FocusOptions): void {
  if (isFocusable(node)) node.focus(options);
}
