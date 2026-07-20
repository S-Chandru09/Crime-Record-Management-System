import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

function Stations() {

    const stations = [

        {
            id: 1,
            name: "MG Road Police Station",
            officers: 2,
            cases: 2
        },

        {
            id: 2,
            name: "Whitefield Police Station",
            officers: 2,
            cases: 2
        },

        {
            id: 3,
            name: "Electronic City Police Station",
            officers: 1,
            cases: 1
        }

    ];

    return (

        <div className="page">

            <div className="page-header">

                <div>

                    <h1>Police Stations</h1>

                    <p>Manage Police Stations</p>

                </div>

                <button className="add-btn">

                    <FaPlus />

                    Add Station

                </button>

            </div>

            <input
                className="search-input"
                type="text"
                placeholder="Search Police Station..."
            />

            <table className="case-table">

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Station Name</th>

                        <th>Officers</th>

                        <th>Total Cases</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {stations.map((station) => (

                        <tr key={station.id}>

                            <td>{station.id}</td>

                            <td>{station.name}</td>

                            <td>{station.officers}</td>

                            <td>{station.cases}</td>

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

export default Stations;