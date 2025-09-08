import Card from "./components/Card";
import Form from "./components/Fom";
import { Layout } from "./components/Layout";

const data = [
  { title: "Card 1", description: "Descripción de la card 1", image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg" },
  { title: "Card 2", description: "Descripción de la card 2", image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg" },
  { title: "Card 3", description: "Descripción de la card 3", image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg" },
  { title: "Card 4", description: "Descripción de la card 4", image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg" },
];

function App() {
  return (
    <Layout>

      <Form />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-10">
        {data.map((item) => (
          <Card key={item.title} {...item} />
        ))}
      </div>
    </Layout>
  )
}

export default App













































{/* <div className="grid grid-cols-3 gap-4">
  <div className="bg-gray-100 rounded overflow-hidden">
    <img
      src="https://via.placeholder.com/150"
      alt="Imagen 1"
      className="w-full h-40 object-cover"
    />
  </div>
  <div className="bg-gray-100 rounded overflow-hidden">
    <img
      src="https://via.placeholder.com/150"
      alt="Imagen 2"
      className="w-full h-40 object-cover"
    />
  </div>
  <div className="bg-gray-100 rounded overflow-hidden">
    <img
      src="https://via.placeholder.com/150"
      alt="Imagen 3"
      className="w-full h-40 object-cover"
    />
  </div>
</div> */}