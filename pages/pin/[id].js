import { useRouter } from "next/router";

export default function PinDetail() {
  const router = useRouter();
  const { id } = router.query;

  return (
    <main className="min-h-screen px-8 pt-6 sm:px-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="w-full h-96 bg-skygray rounded" />
        <div>
          <h1 className="text-3xl font-semibold mb-2">Artwork Title</h1>
          <p className="text-gray-700 mb-4">Short description of the artwork. ID: {id}</p>
          <div className="flex gap-3">
            <button className="px-4 py-2 rounded-md bg-olive text-white/90">Like</button>
            <button className="px-4 py-2 rounded-md bg-peach">Save to Board</button>
          </div>
        </div>
      </div>
    </main>
  );
}


