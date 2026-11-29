type Props = {
    params: Promise<{id:string}>;
}

export default async function ProductDetails({params}:Props) {

    const {id} = await params;
  return (
    <div className="p-10">
      <h1 className="text-3xl fomt-bold text-blue-600">
        Product Details
      </h1>
      <p className="mt-4 text-xl">
        Product ID: {id}
      </p>
    </div>
  );
}

// access localhost:3000/products/1
// access localhost:3000/products/34