import { useEffect, useState } from "react"
import styles from './Vitrine.module.css'

function Cardapio() {
  const [products, setProducts] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then(response => response.json())
      .then(dados => {
        setProducts(dados.products) 
        setCarregando(false)
      })
      .catch(erro => {
        console.error("Deu ruim na busca:", erro)
        setCarregando(false)
      })
  }, []) 

  if (carregando) {
    return <h2 className={styles.loading}>Carregando catálogo... 📦</h2>
  }

  return (
    <div className={styles.container}>
      <h1>Catálogo Produtos</h1>
      
      <div className={styles.grid}>
        {products.map(item => (
          <div key={item.id} className={styles.card}>
            <img src={item.thumbnail} alt={item.title} />
            <h3>{item.title}</h3>
            <p>R$ {item.price}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Cardapio