import Panel from "./Panel";
export const metadata = {
  title: "Edición",
  robots: { index: false, follow: false },
};
export default function Page() {
  return (
    <div className="wrap block narrow">
      <div className="kicker">Acceso restringido</div>
      <h1>Edición del registro</h1>
      <Panel />
    </div>
  );
}
