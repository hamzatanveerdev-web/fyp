import React, { useState } from "react";

const CourseNotes = () => {
  const teacherNotes = ["Introduction", "Array & List.", "Functions"];

//   student notes ki object array jis ma student name section and notes name and no of pages in notes 
  const [studentNotes ,setstudentNotes ]=useState([{name:"Ali",section:"D",notes:"Introduction",pages:11},{name:"Ahmed",section:"C",notes:"Array & List.",pages:12},{name:"Haris",section:"B",notes:"Functions",pages:13},{name:"Zain",section:"A",notes:"Introduction",pages:9},{name:"Sufyan",section:"A",notes:"Array & List.",pages:10},{name:"Ali",section:"A",notes:"Functions",pages:10}]);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
          <div className="relative h-16 border-b border-gray-200">
      {/* Right top dropdown */}
      <div className="absolute top-4 right-4">
        <select className="border border-gray-300 p-2 rounded">
          <option>Dr. Zeeshan</option>
          <option>Dr. Sarah Ahmed</option>
          <option>Dr. Ali Khan</option>
        </select>
      </div>
    </div>
      {/* Header */}
      <div className="bg-white rounded-xl p-6 shadow mb-6">
        <p className="text-sm text-green-500 font-medium mb-1">COURSE & INSTRUCTOR</p>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Data Structures</h1>
        <p className="flex items-center text-gray-600 text-sm">
          <span className="mr-2">👨‍🏫</span> Prof. Ahmed
        </p>

         
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search Notes..."
          className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400"
        />
      </div>

      {/* Notes Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Teacher Notes */}
        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-3">
            Teacher notes <span className="text-gray-400 text-sm">{teacherNotes.length} files</span>
          </h2>
          <div className="space-y-3">
            {teacherNotes.map((note, idx) => (
              <div
                key={idx}
                className="bg-white p-4 rounded-lg flex justify-between items-center shadow-sm hover:shadow-md transition"
              >
                <span className="text-gray-800">{note}</span>
                <button className="text-green-500 text-lg">🖨️</button>
              </div>
            ))}
          </div>
        </div>

        {/* Student Notes */}
        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-3">
            Brilliant Student Notes <span className="text-gray-400 text-sm">{studentNotes.length} files</span>
          </h2>
          <div className="space-y-3">
           {studentNotes.map((note, idx) => (
               
                <div key={idx} className="bg-white p-4 rounded-lg flex justify-between items-center shadow-sm hover:shadow-md transition">
                <span className="text-gray-800">
                    {note.name} - {note.section} - {note.notes} ({note.pages} pages)
                       
                </span>
                <button className="text-green-500 text-lg">🖨️</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseNotes;
