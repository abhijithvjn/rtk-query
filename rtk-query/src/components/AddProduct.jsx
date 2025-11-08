import { useAddNewProductMutation } from "../app/service/dummyData";
const AddProduct = () => {
    const [addNewProduct, { data, isLoading, error }] = useAddNewProductMutation();

    if (error) {
        return <h1>Something went wrong</h1>;
    }

    if (isLoading) {
        return <h1>Loading...</h1>;
    }

    const handleAddProduct = async () => {
        try {
            const newProductData = {
                id: 1,
                title: "New Product",
                description: "This is a new product",
            };
           await addNewProduct(newProductData);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div>
            <h1>AddProduct</h1>
            <button onClick={handleAddProduct}>Add</button>
            {data?.title && <p>{data.title}</p>}
            {data?.description && <p>{data.description}</p>}
        </div>
    );
};

export default AddProduct;
