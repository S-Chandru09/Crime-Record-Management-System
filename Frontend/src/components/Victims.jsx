import { FaSearch } from "react-icons/fa";

function Victims() {

    const victims = [

        {
            id: 1,
            name: "Ramesh",
            caseNo: "CR1001"
        },

        {
            id: 2,
            name: "Sita",
            caseNo: "CR1002"
        },

        {
            id: 3,
            name: "Ajay",
            caseNo: "CR1003"
        },

        {
            id: 4,
            name: "Kavya",
            caseNo: "CR1004"
        },

        {
            id: 5,
            name: "Manoj",
            caseNo: "CR1005"
        }

    ];

    return (

        <div className="page">

            <div className="page-header">

                <div>

                    <h1>Victims</h1>

                    <p>Victim Information</p>

                </div>

            </div>

            <div className="search-box">

                <FaSearch />

                <input
                    type="text"
                    placeholder="Search Victim..."
                />

            </div>

            <table className="case-table">

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Victim Name</th>

                        <th>Case Number</th>

                    </tr>

                </thead>

                <tbody>

                    {victims.map((victim) => (

                        <tr key={victim.id}>

                            <td>{victim.id}</td>

                            <td>{victim.name}</td>

                            <td>{victim.caseNo}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default Victims;