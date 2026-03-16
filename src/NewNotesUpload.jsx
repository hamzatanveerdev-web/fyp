import React, { useState } from "react";

const NewNotesUpload = () => {
  const [notify, setNotify] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-xl bg-white rounded-xl shadow p-6 space-y-5">

        {/* Notes Title */}
        <div>
          <label className="text-sm font-medium text-gray-600">
            Notes Title
          </label>
          <input
            type="text"
            placeholder="e.g., Data Structures - Lecture 05"
            className="w-full mt-2 border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Course */}
        <div>
          <label className="text-sm font-medium text-gray-600">Course</label>
          <select className="w-full mt-2 border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400">
            <option>Select Course</option>
            <option>Data Structures</option>
            <option>Database Systems</option>
            <option>Operating Systems</option>
          </select>
        </div>

        {/* Week + Lecture */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-600">
              Week No:
            </label>
            <input
              type="number"
              placeholder="01"
              className="w-full mt-2 border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">
              No of Pages:
            </label>
            <input
              type="number"
              placeholder="12"
              className="w-full mt-2 border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </div>

        {/* Upload Document */}
        <div>
          <label className="text-sm font-medium text-gray-600">
            Upload Document
          </label>

          <div className="mt-2 border-2 border-dashed border-blue-300 rounded-lg p-10 text-center cursor-pointer hover:bg-gray-50">
            <input type="file" className="hidden" id="fileUpload" />
            <label htmlFor="fileUpload" className="cursor-pointer">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 flex items-center justify-center bg-gray-200 rounded-full mb-3">
                  📄
                </div>
                <p className="text-gray-500 text-sm">
                  Tap to select file (png, jpg, jpeg) or pdf
                </p>
              </div>
            </label>
          </div>
        </div>

        {/* Notify Students */}
        <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
          <div>
            <p className="font-medium text-gray-700">Notify Students</p>
            <p className="text-xs text-gray-500">
              Send an instant alert to classmates when approve notes
            </p>
          </div>

          {/* Toggle */}
          <button
            onClick={() => setNotify(!notify)}
            className={`w-12 h-6 flex items-center rounded-full p-1 transition ${
              notify ? "bg-blue-500" : "bg-gray-300"
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow transform transition ${
                notify ? "translate-x-6" : ""
              }`}
            />
          </button>
        </div>

        {/* Submit */}
        <button className="w-full bg-slate-800 text-white py-3 rounded-lg font-medium hover:bg-slate-700 transition">
          ⬆ Send Request
        </button>
      </div>
    </div>
  );
};

export default NewNotesUpload;