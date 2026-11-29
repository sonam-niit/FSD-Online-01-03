type Props = {
    params: Promise<{
        category: string;
        slug: string
    }>;
}

export default async function BlogDetails({params}:Props) {

    const {category,slug} = await params;
  return (
    <div className="p-10">
      <h1 className="text-3xl fomt-bold text-blue-600">
        {category}
      </h1>
      <p className="mt-4 text-xl">
        {slug}
      </p>
    </div>
  );
}

// access localhost:3000/blog/techonogy/react
// access localhost:3000/blog/techonogy/next.js
// access localhost:3000/blog/electoronics/iphone