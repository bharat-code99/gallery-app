import axios from "axios";
import { useCallback, useEffect, useState } from "react";

export default function App() {
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [loading, setLoading] = useState(false);

  const getData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=${limit}`);
      setImages(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, limit]);

  useEffect(() => {
    getData();
  }, [page, limit]);

  return (
    <>
      {loading && (
        <div className="absolute bottom-0 right-0 w-screen h-screen bg-black/5 backdrop-blur-xs grid place-items-center z-10">
          <div className="w-20 h-20 border-4 border-gray-300 border-t-blue-400 rounded-full animate-[spin_0.5s_linear_infinite]" />
        </div>
      )}
      <div className="p-10 h-screen overflow-y-auto scrollbar-none">
        <div className="flex justify-center gap-10 flex-wrap">
          {images.map((image) => (
            <a
              href={image.url}
              target="_"
              key={image.id}
              className="relative w-[300px] h-[250px] rounded-md overflow-hidden shadow-md hover:shadow-xl duration-200"
            >
              <img src={image.download_url} alt={image.id} className="w-full h-full object-cover" />
              <div className="absolute left-0 bottom-0 w-full py-3 bg-white/50 backdrop-blur-xs text-center">
                <p className="text-gray-800 font-medium">{image.author}</p>
              </div>
            </a>
          ))}
        </div>
        <div className="text-center space-x-3 mt-10">
          <button
            onClick={() => {
              setPage((prev) => Math.max(1, prev - 1));
            }}
            className="px-3 py-1.5 rounded-md bg-blue-400 border border-blue-500 text-white font-medium active:scale-95 cursor-pointer"
          >
            Prev
          </button>
          <select
            className="p-2 outline-none rounded-md text-sm"
            value={limit}
            onChange={(e) => setLimit(e.target.value)}
          >
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="30">30</option>
            <option value="40">40</option>
            <option value="50">50</option>
          </select>
          <button
            onClick={() => setPage((prev) => prev + 1)}
            className="px-3 py-1.5 rounded-md bg-blue-400 border border-blue-500 text-white font-medium active:scale-95 cursor-pointer"
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}
