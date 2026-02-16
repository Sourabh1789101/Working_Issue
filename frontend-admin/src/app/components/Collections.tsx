import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, GripVertical } from "lucide-react";
import { api, type CategoryRes } from "../api/client";

export function Collections() {
  const [collections, setCollections] = useState<CategoryRes[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    api.getCategories().then((r) => {
      if (cancelled) return;
      if (r.error) setError(r.error);
      else if (r.data?.data) setCollections(r.data.data);
      setLoading(false);
    });
    return () => { cancelled = true; };
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this category?")) return;
    const res = await api.deleteCategory(id);
    if (res.error) setError(res.error);
    else setCollections((prev) => prev.filter((c) => c._id !== id));
  };

  if (loading) {
    return (
      <div className="flex-1 p-8 flex items-center justify-center">
        <p className="text-gray-500">Loading collections (categories)…</p>
      </div>
    );
  }

  return (
    <div className="flex h-full">
      <div className="flex-1 p-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Collections (Categories)</h2>
            <p className="text-gray-600 mt-1">From backend – image URL can be set from AWS upload</p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-lg">{error}</div>
        )}

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">Order</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">Image</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">Slug</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">Image URL (AWS)</th>
                  <th className="px-6 py-4 text-right text-sm font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {collections.map((col) => (
                  <tr key={col._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <GripVertical className="w-5 h-5 text-gray-400 cursor-move" />
                    </td>
                    <td className="px-6 py-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                        {col.imageUrl ? (
                          <img src={col.imageUrl} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-2xl">📁</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900">{col.name}</p>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{col.slug}</td>
                    <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate" title={col.imageUrl || ""}>
                      {col.imageUrl || "–"}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleDelete(col._id)}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {collections.length === 0 && !loading && (
          <p className="text-gray-500 mt-4">No categories yet. Add categories from the backend or via API.</p>
        )}
      </div>
    </div>
  );
}
