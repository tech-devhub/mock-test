"use client";

import Image from "next/image";
import { useState } from "react";
import Button from "./button";
type TableProps = {
  tableData: {
    id: number;
    title: string;
    description: string;
    image: string;
  }[];
};

const Table = ({ tableData }: TableProps) => {
  const [active, setActive] = useState("active");

  const [currentPage, setCurrentPage] = useState(1);
  const [erroredImages, setErroredImages] = useState<Record<number, boolean>>(
    {},
  );

  const rowsPerPage = 5;

  const totalPages = Math.ceil(tableData.length / rowsPerPage);

  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;

  const currentRows = tableData.slice(indexOfFirstRow, indexOfLastRow);

  // 🔥 Reset page when tab changes
  const handleTabChange = (value: string) => {
    setActive(value);
    setCurrentPage(1);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* 🔹 Header */}
      <div className="flex justify-between items-center">
        {/* Tabs */}
        <div className="flex gap-2">
          <Button
            text="Active"
            onClick={() => handleTabChange("active")}
            className={`p-3 rounded-lg ${
              active === "active" ? "bg-blue-200" : "bg-gray-200"
            }`}
          />

          <Button
            text="Completed"
            onClick={() => handleTabChange("completed")}
            className={`p-3 rounded-lg ${
              active === "completed" ? "bg-blue-200" : "bg-gray-200"
            }`}
          />
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <div className="bg-gray-200 p-2 rounded-lg cursor-pointer">
            Filter
          </div>
          <div className="bg-gray-200 p-2 rounded-lg cursor-pointer">
            Export
          </div>
        </div>
      </div>

      {/* 🔹 Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Description</th>
              <th className="p-3 text-left">Image</th>
            </tr>
          </thead>

          <tbody>
            {currentRows.length > 0 ? (
              currentRows.map((item) => (
                <tr key={item.id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{item.id}</td>

                  <td className="p-3 font-medium">{item.title}</td>

                  {/* Description */}
                  <td className="p-3 max-w-xs">
                    <p
                      className="line-clamp-2 text-sm text-gray-600"
                      title={item.description}
                    >
                      {item.description}
                    </p>
                  </td>

                  {/* Image */}
                  <td className="p-3">
                    <Image
                      src={
                        erroredImages[item.id] ? "/fallback.png" : item.image
                      }
                      alt={item.title}
                      width={64}
                      height={64}
                      className="w-16 h-16 object-cover rounded-md border"
                      onError={() =>
                        setErroredImages((prev) => ({
                          ...prev,
                          [item.id]: true,
                        }))
                      }
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="text-center p-4">
                  No data found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 🔹 Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center">
          {/* Prev */}
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
          >
            Prev
          </button>

          {/* Page Numbers */}
          <div className="flex gap-2">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 rounded ${
                  currentPage === i + 1
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          {/* Next */}
          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Table;
