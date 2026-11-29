import Link from "next/link";

const products= [
    {id:101,name:"Laptop",price:55000},
    {id:102,name:"Mobile",price:25000},
    {id:103,name:"HeadPhones",price:2000}
]
export default function Products() {
  return (
    <div className="p-10">
        <h1 className="text-3xl fomt-bold text-blue-600">
        Products
      </h1>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {
            products.map(product=>(
                <div key={product.id} className="rounded-lg border p-5">
                    <h2 className="text-xl font-bold">
                        {product.name}
                    </h2>
                    <p className="my-3">
                        Price: {product.price}
                    </p>
                    <Link href={`/products/${product.id}`}
                    className="rounded bg-blue-600 px-4 py-2 text-white">
                        View Details
                    </Link>
                </div>
            ))
        }
      </div>
    </div>
  );
}
