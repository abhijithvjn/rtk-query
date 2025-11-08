import { useGetAllProductQuery } from "../app/service/dummyData";
import { productsApi } from "../app/service/dummyData";

const Products = () => {
  const {data, isError, isLoading} = useGetAllProductQuery();
  console.log(data, "data")
  if (isError) {
    return <h1>Something went wrong</h1>
  }
  if (isLoading) {
    return <h1>Loading...</h1>
  }
  return (
    <div>
      <h1>Products</h1>
      {data?.products?.map((product) => (
        <div key={product.id}>
          <h2>{product.title}</h2>
          <p>{product.description}</p>
        </div>
      ))}

    </div>
  )
}

export default Products