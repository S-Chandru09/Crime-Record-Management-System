import { FaSearch, FaEdit, FaTrash } from "react-icons/fa";

function Criminals() {

    const criminals = [

        {
            id: 1,
            name: "Vijay",
            caseNo: "CR1003"
        },

        {
            id: 2,
            name: "Mahesh",
            caseNo: "CR1001"
        },

        {
            id: 3,
            name: "Ravi",
            caseNo: "CR1002"
        },

        {
            id: 4,
            name: "Kumar",
            caseNo: "CR1005"
        },

        {
            id: 5,
            name: "Suresh",
            caseNo: "CR1004"
        }

    ];

    return (

        <div className="page">

            <div className="page-header">

                <div>

                    <h1>Criminals</h1>

                    <p>Manage Criminal Records</p>

                </div>

            </div>

            <div className="search-box">

                <FaSearch />

                <input
                    type="text"
                    placeholder="Search Criminal..."
                />

            </div>

            <table className="case-table">

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Criminal Name</th>

                        <th>Case Number</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {criminals.map((criminal) => (

                        <tr key={criminal.id}>

                            <td>{criminal.id}</td>

                            <td>{criminal.name}</td>

                            <td>{criminal.caseNo}</td>

                            <td>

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

export default Criminals;