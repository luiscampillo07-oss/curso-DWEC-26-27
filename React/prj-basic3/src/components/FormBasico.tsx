const FormBasico = () => {
  function mostrarTexto(datos: FormData): void {
    //1.Declaro una variable por cada elemento qe quiero extraer del formulario.
    const texto = datos.get("texto");

    //2.Validamos los datos para que todo lo que pongamos es texto
    if (typeof texto === "string") {
      if (texto.length > 0 || texto !== "") {
        console.log(texto);
      } else {
        console.log("Hola Mundo");
      }
    }
  }

  return (
    <div>
      <form
        action={mostrarTexto}
        className="group relative w-full overflow-hidden rounded-3xl border border-white/60 bg-white/80 p-7 shadow-xl shadow-indigo-200/40 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-300/40"
      >
        {/* Línea de acento superior */}
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-400" />

        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-lg text-white shadow-lg shadow-indigo-300/50">
            📝
          </span>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-800">
              Formulario básico
            </h1>
            <p className="text-xs text-slate-500">
              Escribe un texto y envíalo a la consola
            </p>
          </div>
        </div>

        <label
          htmlFor="texto"
          className="mb-1.5 block text-sm font-medium text-slate-700"
        >
          Texto
        </label>
        <input
          id="texto"
          type="text"
          name="texto"
          aria-label="texto"
          placeholder="Escribe algo aquí"
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-inner outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/15"
        />

        <button
          type="submit"
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-300/50 transition duration-200 hover:from-indigo-700 hover:to-violet-700 hover:shadow-xl hover:shadow-indigo-400/50 focus:outline-none focus:ring-4 focus:ring-indigo-500/35 active:scale-[.98]"
        >
          Enviar información a la consola
          <span aria-hidden="true">→</span>
        </button>
      </form>
    </div>
  );
};

export default FormBasico;
