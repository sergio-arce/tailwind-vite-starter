export default function Form() {
  return (
    <form className="max-w-md mx-auto bg-white p-6 rounded shadow-md space-y-4">
      <h2 className="text-2xl font-bold">Contacto</h2>

      <input
        type="text"
        placeholder="Nombre"
        className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500"
      />

      <button
        type="submit"
        className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
      >
        Enviar
      </button>
    </form>
  );
}