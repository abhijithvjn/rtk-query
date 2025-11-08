import { useUpdateProductMutation } from "../app/service/dummyData";
const UpdataProduct = ({productId}) => {
  const [updateProduct, { data, isLoading, error }] = useUpdateProductMutation(); 
  if (error){
    return <h1>Something went wrong</h1>
  }

  if (isLoading){
    return <h1>Loading...</h1>
  }

  const handleUpdateProduct = async () => {
    try {
      const updatedProductData = {
        title: "Updated Product",
        description: "This is an updated product",
      };
      await updateProduct({id: productId, updateProduct: updatedProductData});
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>Update Product</h1>
    <button onClick={handleUpdateProduct} disabled={isLoading}>Update Product</button>
    {data?.title && <p>{data.title}</p>}
    {data?.description && <p>{data.description}</p>}
    </div>
  )
}

export default UpdataProduct