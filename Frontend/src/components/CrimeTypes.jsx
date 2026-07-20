import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

function CrimeTypes() {

    const crimes = [

        {
            id: 1,
            type: "Theft"
        },

        {
            id: 2,
            type: "Murder"
        },

        {
            id: 3,
            type: "Cyber Crime"
        },

        {
            id: 4,
            type: "Fraud"
        },

        {
            id: 5,
            type: "Kidnapping"
        }

    ];

    return (

        <div className="page">

            <div className="page-header">

                <div>

                    <h1>Crime Types</h1>

                    <p>Manage Crime Categories</p>

                </div>

                <button className="add-btn">

                    <FaPlus />

                    Add Crime

                </button>

            </div>

            <input
                className="search-input"
                type="text"
                placeholder="Search Crime Type..."
            />

            <table className="case-table">

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Crime Type</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {crimes.map((crime) => (

                        <tr key={crime.id}>

                            <td>{crime.id}</td>

                            <td>{crime.type}</td>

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

export default CrimeTypes;