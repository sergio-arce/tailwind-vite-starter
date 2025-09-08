export const NavBar = () => {
  return (
    <nav className="bg-gray-800 text-white py-6 px-30 flex justify-between items-center">
      <h1 className="text-xl font-bold">Mi app</h1>
      <ul className="flex gap-4">
        <li><a href="#" className="hover:underline">Inicio</a></li>
        <li><a href="#" className="hover:underline">Acerca</a></li>
        <li><a href="#" className="hover:underline">Contacto</a></li>
      </ul>
    </nav>
  )
}