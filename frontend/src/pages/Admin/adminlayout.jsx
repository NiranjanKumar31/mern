
import { Link, Outlet } from "react-router-dom";

function Adminlayout() {

    return (
        <>
            <nav>

                <Link to="admindashboard">
                    Admin Dashboard
                </Link>

                <Link to="adminsettings">
                    Settings
                </Link>

                <Link to="userdetails">
                    User Details
                </Link>

            </nav>

            <Outlet />
        </>
    );
}

export default Adminlayout;
