import React, { useState } from "react";

const PrintOrder = () => {
  const [copies, setCopies] = useState(2);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">

        {/* LEFT SECTION */}
        <div className="md:col-span-2 space-y-6">

          {/* Course Card */}
          <div className="bg-gradient-to-r from-blue-900 to-slate-900 text-white rounded-xl p-6 shadow">
            <div className="flex justify-between text-sm mb-4">
              <span className="bg-blue-700 px-3 py-1 rounded-full">Course Name</span>
              <span className="bg-blue-700 px-3 py-1 rounded-full">#Notes Id</span>
            </div>

            <h2 className="text-2xl font-semibold">
              Data Structure and Algorithms
            </h2>

            <p className="text-gray-300 mt-2">Teacher Name</p>

            <div className="flex gap-6 text-sm mt-4 text-gray-300">
              <p>Week No : 1</p>
              <p>No of Pages : 12</p>
            </div>
          </div>

          {/* Print Settings */}
          <div className="bg-white rounded-xl p-6 shadow">
            <h3 className="font-semibold text-gray-700 mb-6">
              Print Settings
            </h3>

            <div className="grid md:grid-cols-2 gap-6">

              {/* Color Mode */}
              <div>
                <p className="text-sm text-gray-500 mb-2">COLOR MODE</p>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="colorMode" defaultChecked />
                    Color
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="colorMode" />
                    B/W
                  </label>
                </div>
              </div>

              {/* Print Sides */}
              <div>
                <p className="text-sm text-gray-500 mb-2">PRINT SIDES</p>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="printSides" defaultChecked />
                    Single
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="printSides" />
                    Double
                  </label>
                </div>
              </div>

              {/* Copies */}
              <div>
                <p className="text-sm text-gray-500 mb-2">NO. OF COPIES</p>
                <div className="flex items-center bg-slate-900 text-white w-32 rounded-lg overflow-hidden">
                  <button
                    className="px-3 py-2"
                    onClick={() => setCopies(copies > 1 ? copies - 1 : 1)}
                  >
                    -
                  </button>

                  <span className="flex-1 text-center">{copies}</span>

                  <button
                    className="px-3 py-2"
                    onClick={() => setCopies(copies + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Pickup Time */}
              <div>
                {/* <p className="text-sm text-gray-500 mb-2">PICKUP TIME</p>
                <select className="border rounded-lg p-2 w-full">
                  <option>Today, 2:30 PM</option>
                  <option>Today, 4:00 PM</option>
                  <option>Tomorrow, 10:00 AM</option>
                </select> */}
                <p className="text-sm text-gray-500 mb-2">PICKUP TIME</p>
                <input type="time" />
              </div>

            </div>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="bg-gray-200 rounded-xl p-6 shadow h-fit">
          <h3 className="text-blue-600 font-semibold mb-6">
            ORDER SUMMARY
          </h3>

          <div className="space-y-4 text-sm">
            <div className="flex justify-between">
              <span>Total Amount</span>
              <span className="font-semibold">50</span>
            </div>

            <div className="flex justify-between">
              <span>Wallet Balance</span>
              <span className="text-green-600 font-semibold">5000</span>
            </div>

            <hr />

            <div className="flex justify-between text-lg font-semibold">
              <span>After Pay</span>
              <span className="text-blue-600">4950</span>
            </div>
          </div>

          <button className="mt-8 w-full bg-slate-900 text-white py-3 rounded-xl shadow hover:bg-slate-800">
            Pay & Order
          </button>

          <p className="text-xs text-center text-gray-500 mt-3">
            Safe & Secure Payment
          </p>
        </div>

      </div>
    </div>
  );
};

export default PrintOrder;
