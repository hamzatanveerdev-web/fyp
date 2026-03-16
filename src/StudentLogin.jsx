import { Link } from "react-router-dom";
const StudentLogin = () => {
  return (
    <div className="min-h-screen bg-slate-200 flex flex-col items-center px-6 pt-10">
      
      {/* Heading */}
      <h1 className="text-3xl font-bold text-black leading-tight mb-16 text-left w-full max-w-sm">
        Stationery & <br /> Photo Copy Management
      </h1>

      {/* Card */}
      <div className="w-full max-w-sm bg-gray-100 rounded-3xl p-8 shadow-sm">
        
        <h2 className="text-3xl text-center font-medium text-gray-700 mb-8">
          Login
        </h2>

        {/* Form */}
        <div className="flex flex-col gap-5">
          
          {/* Name */}
          <div>
            <label className="text-gray-600 text-sm">Name</label>
            <input
              type="text"
              placeholder="Your full name..."
              className="w-full mt-1 px-4 py-2 rounded-full border border-gray-300 bg-gray-200 text-sm focus:outline-none"
            />
          </div>

          {/* Arid No */}
          <div>
            <label className="text-gray-600 text-sm">Arid no</label>
            <input
              type="text"
              placeholder="Your Arid No.."
              className="w-full mt-1 px-4 py-2 rounded-full border border-gray-300 bg-gray-200 text-sm focus:outline-none"
            />
          </div>
          <Link to="/dashboard" className="mt-8 bg-slate-800 flex items-center justify-center text-white py-3 rounded-2xl text-lg hover:bg-slate-900 transition"> Login</Link>
        

        </div>
      </div>

    </div>
  );
};

export default StudentLogin;