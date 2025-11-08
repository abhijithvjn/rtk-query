import {useGetProductByIdQuery} from '../app/service/dummyData'
const SpecificProduct = () => {
  const {data, isError, isLoading} = useGetProductByIdQuery(2);
  if(isError){
    return <h1>Something went wrong</h1>
  }
  if(isLoading){
    return <h1>Loading...</h1>
  }
  return (
    <div>
      <h1>SpecificProduct</h1>
      <h2>{data?.title}</h2>
      <h3>{data?.category}</h3>
      <p>{data?.description}</p>
    </div>
  )
}

export default SpecificProduct