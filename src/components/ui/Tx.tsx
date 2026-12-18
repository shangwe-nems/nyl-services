import { Fragment } from "react";
import { TODO_PATTERN } from "~/lib/typo";

/**
 * Renders a content string, highlighting any "[À COMPLÉTER : …]" or
 * "[À CONFIRMER]" marker so it cannot go unnoticed before going live.
 */
export function Tx({ children }: { children: string }) {
  if (!TODO_PATTERN.test(children)) return <>{children}</>;
  return (
    <>
      {children.split(TODO_PATTERN).map((part, index) =>
        index % 2 === 1 ? (
          <mark key={index} className="todo">
            {part}
          </mark>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}
