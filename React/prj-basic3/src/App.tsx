import FormBasico from "./components/FormBasico";
import Login from "./components/Login";

const App = () => {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-sky-100 px-4 py-10">
      {/* Halos decorativos de fondo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-300/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl"
      />

      <header className="relative mb-10 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-600 shadow-sm backdrop-blur">
          React 19 · useActionState
        </span>
        <h1 className="mt-4 bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
          Ejemplo de formulario en React 19
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-slate-500 sm:text-base">
          Formulario básico y login, estilizados con Tailwind CSS.
        </p>
      </header>

      <main className="relative grid w-full max-w-4xl grid-cols-1 gap-8 md:grid-cols-2 md:items-start">
        <FormBasico />
        <Login />
      </main>
    </div>
  );
};

export default App;
