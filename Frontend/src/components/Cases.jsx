import { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash, FaEye } from "react-icons/fa";

function Cases() {
    const [showForm, setShowForm] = useState(false);

const [caseNumber, setCaseNumber] = useState("");

const [crimeTypeId, setCrimeTypeId] = useState("");

const [stationId, setStationId] = useState("");

    const [caseList, setCaseList] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadCases();
    }, []);

    function loadCases() {
        fetch("http://localhost:3000/cases")
            .then((res) => res.json())
            .then((data) => {
                setCaseList(data);
            })
            .catch((err) => console.error(err));
    }

    const filteredCases = caseList.filter((item) =>
        item.case_number.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="cases-page">

            <div className="page-header">

                <div>
                    <h1>Cases</h1>
                    <p>Crime Record Management</p>
                </div>

                <button className="add-btn">
                    <FaPlus /> Add Case
                </button>

            </div>

            <div className="search-box">

                <input
                    type="text"
                    placeholder="Search Case Number..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            <table className="case-table">

                <thead>

                    <tr>

                        <th>Case ID</th>
                        <th>Case Number</th>
                        <th>Crime Type ID</th>
                        <th>Station ID</th>
                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {filteredCases.map((item) => (

                        <tr key={item.case_id}>

                            <td>{item.case_id}</td>

                            <td>{item.case_number}</td>

                            <td>{item.crime_type_id}</td>

                            <td>{item.station_id}</td>

                            <td>

                                <button className="view-btn">
                                    <FaEye />
                                </button>

                                <button className="edit-btn">
                                    <FaEdit />
                                </button>

                                <button className="delete-btn">
                                    <FaTrash />
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );

}

export default Cases;