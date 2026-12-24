/**
 * Contents of a long page: rows of section links, each row with an optional
 * label (a level, "Старт") in its own column, so wrapped links stay aligned
 * under each other instead of slipping under the label. Used by every page
 * that opens with such a list, so they all look the same.
 */
export interface JumpLink {
  href: string;
  title: string;
  /** Shown after the title, e.g. how many topics the section has. */
  count?: number | string;
  /** Text in English (gets the English font). */
  en?: boolean;
  /** With JumpNav `columns`: the column this link belongs to. */
  column?: string;
}

export interface JumpRow {
  label?: string;
  /** Makes the label itself a link, e.g. to the level's first section. */
  labelHref?: string;
  links: JumpLink[];
}

/**
 * With `columns`, rows that share the same sections (levels × categories)
 * become a table on wide screens: one column per section, the count in each
 * cell, so equal sections line up. Narrow screens get only the rows' labels
 * (the levels) as big buttons: the sections are listed inside each level.
 */
export function JumpNav({
  label,
  rows,
  columns,
}: {
  label: string;
  rows: JumpRow[];
  columns?: string[];
}) {
  if (columns) {
    return (
      <>
        <JumpTable label={label} rows={rows} columns={columns} />
        <JumpCompact label={label} rows={rows} />
      </>
    );
  }
  return <JumpList label={label} rows={rows} />;
}

function JumpTable({
  label,
  rows,
  columns,
}: {
  label: string;
  rows: JumpRow[];
  columns: string[];
}) {
  const grid = { gridTemplateColumns: `4.5rem repeat(${columns.length}, minmax(0, 1fr))` };
  const plain = rows.filter((row) => !row.links.some((l) => l.column));
  const table = rows.filter((row) => row.links.some((l) => l.column));
  return (
    <nav className="card hidden px-4 lg:block" aria-label={label}>
      {plain.length > 0 && (
        <div className="divide-y divide-line border-b border-line">
          {plain.map((row, i) => (
            <Row key={row.label ?? i} row={row} labelled />
          ))}
        </div>
      )}
      <div className="grid items-end gap-x-2 pt-4 pb-2" style={grid} aria-hidden="true">
        <span />
        {columns.map((column) => (
          <span key={column} className="px-1 text-center text-xs leading-tight text-muted">
            {column}
          </span>
        ))}
      </div>
      <div className="divide-y divide-line">
        {table.map((row) => (
          <div key={row.label} className="grid items-center gap-x-2 py-2" style={grid}>
            <RowLabel row={row} />
            {columns.map((column) => {
              const link = row.links.find((l) => l.column === column);
              return link ? (
                <a
                  key={column}
                  href={link.href}
                  className="chip justify-center"
                  aria-label={`${row.label}: ${link.title}${
                    link.count !== undefined ? `, ${link.count}` : ""
                  }`}
                >
                  {link.count ?? "→"}
                </a>
              ) : (
                <span key={column} className="text-center text-muted" aria-hidden="true">
                  ·
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </nav>
  );
}

function RowLabel({ row }: { row: JumpRow }) {
  return row.labelHref ? (
    <a href={row.labelHref} className="eyebrow self-center hover:underline">
      {row.label}
    </a>
  ) : (
    <span className="eyebrow self-center">{row.label}</span>
  );
}

function Row({ row, labelled }: { row: JumpRow; labelled: boolean }) {
  return (
    <div className={`grid gap-2 py-3 ${labelled ? "sm:grid-cols-[4.5rem_1fr] sm:gap-4" : ""}`}>
      {labelled &&
        (row.labelHref ? (
          <a href={row.labelHref} className="eyebrow inline-flex min-h-11 items-center self-start hover:underline sm:min-h-0 sm:pt-2.5">
            {row.label}
          </a>
        ) : (
          <span className="eyebrow self-start sm:pt-2.5">{row.label}</span>
        ))}
      <ul className="flex flex-wrap gap-2">
        {row.links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className={`chip ${link.en ? "en" : ""}`}>
              {link.title}
              {link.count !== undefined && <span className="chip-count">{link.count}</span>}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function JumpCompact({ label, rows }: { label: string; rows: JumpRow[] }) {
  const plain = rows.filter((row) => !row.labelHref);
  const levels = rows.filter((row) => row.labelHref);
  return (
    <nav className="card divide-y divide-line px-4 lg:hidden" aria-label={label}>
      {plain.map((row, i) => (
        <Row key={row.label ?? i} row={row} labelled />
      ))}
      <div className="grid grid-cols-3 gap-2 py-3 sm:grid-cols-6">
        {levels.map((row) => {
          const count = row.links.reduce((n, link) => n + (typeof link.count === "number" ? link.count : 0), 0);
          return (
            <a key={row.label} href={row.labelHref} className="chip min-h-11 justify-center">
              <span className="en font-semibold">{row.label}</span>
              {count > 0 && <span className="chip-count">{count}</span>}
            </a>
          );
        })}
      </div>
    </nav>
  );
}

function JumpList({ label, rows }: { label: string; rows: JumpRow[] }) {
  const labelled = rows.some((row) => row.label);
  return (
    <nav className="card divide-y divide-line px-4" aria-label={label}>
      {rows.map((row, i) => (
        <Row key={row.label ?? i} row={row} labelled={labelled} />
      ))}
    </nav>
  );
}
