type Props = {
    params: Promise<{
        slug: string[];
    }>;
}
export default async function Docs({params}:Props) {

    const {slug} = await params;
  return (
    <div className="p-10">
      <h1 className="text-3xl fomt-bold text-blue-600">
        Documentation
      </h1>
      <p className="mt-4 text-xl">
        {slug.join("/ ")}
      </p>
    </div>
  );
}

// access localhost:3000/docs/react
// access localhost:3000/docs/react/hooks
// access localhost:3000/docs/react/hooks/use-state