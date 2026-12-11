import { useActionState } from "react";

//react llama a esta funcion cuando envias el formulario
//cuando ponemos _ delante de una variable es que no la vamos a usar
function comprobarLogin(_mensajeAnterior: string, datos: FormData): string {
  const usuario = datos.get("usuario");
  const clave = datos.get("clave");

  if (usuario === "root" && clave === "1234") {
    return "Bienvenid@ , root";
  }
  return "Usuario o contraseña incorrecto";
}

function Login() {
  //  function enviar(datos: FormData): void{
  //    const usuario = datos.get("usuario");
  //    const clave = datos.get("clave");
  //  }

  //useActionState es un elemento que permite obtenenr los valores de un formulario y guardarlo en variables
  //- mensaje --> contiene el texto que envio funcion
  //- enviar --> es la funcion que conecatamos al formulario
  //- valorInicial --> es el mensaje inicial antes del primer input
  //const [ mensaje, enviar ] = useActionState(funcion, valorInicial);

  const [mensaje, enviar] = useActionState(comprobarLogin, "");

  return (
    <div>
      <form
        action={enviar}
        className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60"
      >
        <div className="mb-6 text-center">
          <h1 className="text-xl font-semibold tracking-tight text-slate-800">
            Iniciar sesión
          </h1>
          <p className="mt-1 text-sm text-slate-500">Accede a tu cuenta</p>
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="usuario"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Usuario
            </label>
            <input
              id="usuario"
              type="text"
              name="usuario"
              required
              placeholder="Introduce tu usuario"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
            />
          </div>

          <div>
            <label
              htmlFor="clave"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Password
            </label>
            <input
              id="clave"
              type="password"
              name="clave"
              required
              placeholder="Introduce tu contraseña"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
            />
          </div>
        </div>

        <button
          type="submit"
          className="mt-6 w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 active:bg-indigo-800"
        >
          Entrar
        </button>

        {mensaje && (
          <p
            role={mensaje.startsWith("Bienvenid") ? "status" : "alert"}
            className={`mt-4 rounded-lg px-3.5 py-2.5 text-center text-sm font-medium ${
              mensaje.startsWith("Bienvenid")
                ? "bg-emerald-50 text-emerald-700 ring-emerald-200 ring-inset"
                : "bg-red-50 text-red-700 ring-red-200 ring-inset"
            }`}
          >
            {mensaje}
          </p>
        )}
      </form>
    </div>
  );
}

export default Login;
