
import './App.css'
import { UseFetch } from "./hook/UseData";

function App() {

  const {data: info} = UseFetch("https://dummyjson.com/products")

  return (
    <>
      {info?.products && info?.products.map((item, id)=>(
        <div key={id}>
          <h1>{item.title}</h1>
          <img src={item.image} alt="" />
        </div>
      ))}
    </>
  )
}

export default App
