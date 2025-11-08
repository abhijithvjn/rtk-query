import React from 'react'
import Products from './components/Products'
import SpecificProduct from './components/SpecificProduct'
import AddProduct from './components/AddProduct'
import UpdataProduct from './components/UpdataProduct'

const App = () => {
  return (
    <div>
      {/* <Products /> */}
      {/* <SpecificProduct /> */}
      {/* <AddProduct /> */}
      <UpdataProduct  productId={4}/>
    </div>
  )
}

export default App