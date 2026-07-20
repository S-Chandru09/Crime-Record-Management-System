import {
  FaHome,
  FaFolderOpen,
  FaUserShield,
  FaUserFriends,
  FaUserSecret,
  FaBuilding,
  FaListAlt
} from "react-icons/fa";

function Sidebar({ page, setPage }) {
  return (
    <div className="sidebar">

      <h2 className="logo">
        CRMS
      </h2>

      <ul>

        <li
          className={page === "dashboard" ? "active" : ""}
          onClick={() => setPage("dashboard")}
        >
          <FaHome />
          Dashboard
        </li>

        <li
          className={page === "cases" ? "active" : ""}
          onClick={() => setPage("cases")}
        >
          <FaFolderOpen />
          Cases
        </li>

        <li
          className={page === "officers" ? "active" : ""}
          onClick={() => setPage("officers")}
        >
          <FaUserShield />
          Officers
        </li>

        <li
          className={page === "victims" ? "active" : ""}
          onClick={() => setPage("victims")}
        >
          <FaUserFriends />
          Victims
        </li>

        <li
          className={page === "criminals" ? "active" : ""}
          onClick={() => setPage("criminals")}
        >
          <FaUserSecret />
          Criminals
        </li>

        <li
          className={page === "stations" ? "active" : ""}
          onClick={() => setPage("stations")}
        >
          <FaBuilding />
          Police Stations
        </li>

        <li
          className={page === "crime" ? "active" : ""}
          onClick={() => setPage("crime")}
        >
          <FaListAlt />
          Crime Types
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;