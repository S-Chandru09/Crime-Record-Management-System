import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

function Officers() {

    const officers = [

        {
            id: 1,
            name: "Rahul",
            station: "MG Road Police Station"
        },

        {
            id: 2,
            name: "Arun",
            station: "Whitefield Police Station"
        },

        {
            id: 3,
            name: "Sneha",
            station: "Electronic City Police Station"
        },

        {
            id: 4,
            name: "Priya",
            station: "Electronic City Police Station"
        },

        {
            id: 5,
            name: "Kiran",
            station: "Whitefield Police Station"
        }

    ];

    return (

        <div className="page">

            <div className="page-header">

                <div>

                    <h1>Police Officers</h1>

                    <p>Manage Officer Records</p>

                </div>

                <button className="add-btn">

                    <FaPlus />

                    Add Officer

                </button>

            </div>

            <input
                className="search-input"
                type="text"
                placeholder="Search Officer..."
            />

            <table className="case-table">

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Officer Name</th>

                        <th>Police Station</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {officers.map((officer) => (

                        <tr key={officer.id}>

                            <td>{officer.id}</td>

                            <td>{officer.name}</td>

                            <td>{officer.station}</td>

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

export default Officers;