export function DatabaseMissing() {
  return (
    <div className="adm-card adm-empty">
      <h2>Database not connected</h2>
      <p className="adm-muted">
        Set <code>DATABASE_URL</code> to a PostgreSQL connection string, then run <code>npm run db:migrate</code> once to
        create the <code>leads</code> table.
      </p>
    </div>
  );
}
