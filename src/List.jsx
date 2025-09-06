import React from "react";

const List = ({ items, toggleTodo, delTodo, updTodo }) => {
  // Sắp xếp danh sách công việc theo độ ưu tiên
  const danhSachSapXep = [...items].sort((a, b) => a.uuTien - b.uuTien);

  return (
    <div className="overflow-x-auto max-w-full">
      <table className="min-w-full bg-gray-50 rounded-lg overflow-hidden">
        <thead className="bg-gray-200">
          <tr>
            <th className="py-2 px-4 text-left font-semibold text-gray-800">Hoàn thành</th>
            <th className="py-2 px-4 text-left font-semibold text-gray-800">ID công việc</th>
            <th className="py-2 px-4 text-left font-semibold text-gray-800">Độ ưu tiên</th>
            <th className="py-2 px-4 text-left font-semibold text-gray-800">Công việc</th>
            <th className="py-2 px-4 text-left font-semibold text-gray-800">Chi tiết</th>
            <th className="py-2 px-4 text-left font-semibold text-gray-800">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {danhSachSapXep.map((cv) => {
            const tenLop = cv.hoanThanh ? "line-through text-gray-700" : "text-gray-900";
            const bgLop = cv.hoanThanh ? "bg-gray-100" : "bg-white";

            return (
              <tr key={cv.id} className={`border-b ${bgLop}`}>
                <td className="py-2 px-4">
                  <input
                    type="checkbox"
                    checked={cv.hoanThanh}
                    onChange={() => toggleTodo(cv.id)}
                    className="w-5 h-5"
                  />
                </td>
                <td className="py-2 px-4 text-gray-900">{cv.id}</td>
                <td className="py-2 px-4 text-gray-900">{cv.uuTien}</td>
                <td className={`py-2 px-4 ${tenLop}`}>{cv.ten}</td>
                <td className={`py-2 px-4 ${tenLop}`}>{cv.chiTiet}</td>
                <td className="py-2 px-4 flex gap-2">
                  <button
                    onClick={() => updTodo(cv.id)}
                    className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                  >
                    Cập nhật
                  </button>
                  <button
                    onClick={() => delTodo(cv.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default List;
