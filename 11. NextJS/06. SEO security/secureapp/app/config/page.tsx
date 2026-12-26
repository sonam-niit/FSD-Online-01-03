
export default function ConfigPage() {
    const databaseUrl= process.env.DATABASE_URL;
    const appName= process.env.NEXT_PUBLIC_APP_NAME;
  return (
    <div>
      <h1>Environment COnfiguration</h1>
      <p>Application: {appName} </p>
      <p>Database Configured: {databaseUrl ? "Yes":"No"} </p>
    </div>
  );
}
