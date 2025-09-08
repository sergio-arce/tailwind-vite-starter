import { NavBar } from "./NavBar"

export const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* NavBar */}
      <NavBar />

      {/* Container */}
      <main className="flex-grow container mx-auto p-6">
        {children}
      </main>
      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-4">
        {new Date().getFullYear()}
      </footer>
    </div>
  )
}