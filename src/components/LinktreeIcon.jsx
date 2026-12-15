import { siLinktree } from "simple-icons";

// The Linktree logo (from simple-icons), used for the "All links" button.
export default function LinktreeIcon({ size = 16, className = "", ...rest }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden="true" focusable="false" {...rest}>
      <path d={siLinktree.path} />
    </svg>
  );
}
