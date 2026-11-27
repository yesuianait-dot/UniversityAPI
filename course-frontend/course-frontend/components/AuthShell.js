export default function AuthShell({ title, children }) {
  return (
    <main className="auth-card">
      <p className="auth-system">Хичээлийн удирдлагын систем</p>
      <h1>{title}</h1>
      {children}
    </main>
  );
}
