 

//  using react router dom for routing make a navbar component and add links to the navbar component and import the navbar component in the dashboard component and add the links to the navbar component with tailwind css
import { Link } from "react-router-dom";
 const NavBar = () => {
    return (
        <div className="bg-slate-800 shadow-sm w-full h-[80px] flex justify-between items-center px-4 py-4 sticky top-0 z-50">

  {/* Left Links */}
  <div className="ml-4 flex gap-8 font-medium text-white whitespace-nowrap">
    <Link to="/Home" className="hover:text-blue-600">
      Home
    </Link>
     <Link to="/Profile" className="hover:text-blue-600">
      Profile
    </Link>
    <Link to="/CourseNotes" className="hover:text-blue-600">
      Notes
    </Link>
    <Link to="/Stationery" className="hover:text-blue-600">
      Stationery
    </Link>
  </div>

  {/* Right Notification */}
  <div className="text-gray-600 font-medium whitespace-nowrap">
    🔔 Notifications
  </div>

</div>
    );
};

export default NavBar;