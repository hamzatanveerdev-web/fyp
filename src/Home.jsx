import React from "react";
import NavBar from "./NavBar";
import pnicon from "./assets/printnotes.png";
import sticon from "./assets/stationeryicon.png";
import cicon from "./assets/courseicon.png";
import { Link } from "react-router-dom";
const Home = () => {
  const courses = [
    {
      title: "Operating Systems",
      instructor: "Dr. Zeeshan",
      files: 12,
      icon: "📘",
    },
    {
      title: "Distributed Systems",
      instructor: "Dr. Sarah Ahmed",
      files: 8,
      icon: "🖥️",
    },
    {
      title: "Data Analysis",
      instructor: "Dr. Michael K",
      files: 15,
      icon: "📊",
    },
  ];

  return (
    
    <>

  

    <div className="min-h-screen bg-slate-100">

  

      <div className="p-8">
        <div className="max-w-6xl mx-auto">

          {/* Welcome */}
          <div className="mb-8 flex items-center  justify-between">
           <div>

            <h1 className="text-2xl font-semibold text-gray-800">
              Welcome back, Hamza!
            </h1>
           </div>
           {/* card for data */}
            <div className="bg-slate-800 text-white rounded-2xl shadow-sm p-4 flex items-center  ">
          <span className="mr-4 text-gray-400" >Current Status:</span>
          <span>Active Orders 2</span>
            <button className="ml-4 bg-white text-slate-800 px-3 py-1 rounded-lg font-medium hover:bg-gray-100">View Status</button>
            </div>
          </div>

          {/* Top Actions */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-2xl shadow-sm p-6 flex items-center gap-4 hover:shadow-md transition">
           <img src={pnicon} alt="Print Icon" className="w-12 h-12" />
              <div>
                <h3 className="font-semibold text-lg">Print Document</h3>
                <p className="text-gray-500 text-sm">
                  Upload and print your files instantly
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6 flex items-center gap-4 hover:shadow-md transition">
            <img src={sticon} alt="Print Icon" className="w-12 h-12" />
              <div>
                <h3 className="font-semibold text-lg">Buy Stationery</h3>
                <p className="text-gray-500 text-sm">
                  Get pens, notebooks, and more
                </p>
              </div>
            </div>
          </div>

          {/* Upload Banner */}
          <div className="bg-slate-800 text-white rounded-2xl p-6 flex justify-between items-center mb-10">
            <div>
              <h3 className="text-lg font-semibold">
               upload your Hand Written notes Helps Your Classmates
              </h3>
             
            </div>

            <button className="bg-white text-slate-800 px-5 py-2 rounded-lg font-medium hover:bg-gray-100">
              Upload Note
            </button>
          </div>

          {/* Search */}
          <div className="mb-6">
            <div className="w-full flex items-center gap-3 rounded-2xl">
              <input
                type="text"
                placeholder="Search Course"
                className="w-full p-3 border border-gray-300 rounded-[10px] outline-none"
              />
              <button className="bg-slate-800 text-white p-3 rounded-r-lg hover:bg-slate-600">
                Search
              </button>
            </div>
          </div>

          {/* Courses */}
          <div className="grid md:grid-cols-3 gap-6">
            {courses.map((course, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition"
              >
               <img src={cicon} alt="Course Icon" className="w-10 h-10 mb-4" />

                <h3 className="font-semibold text-gray-800">
                  {course.title}
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  {course.instructor} • {course.files} Files
                </p>

                <Link to="/CourseNotes" className="mt-4 inline-block text-green-500 hover:underline">
                  View Notes
                </Link>
              </div>
            ))}
          </div>

        </div>
      </div>

    </div>
    </>
  );
};

export default Home;
