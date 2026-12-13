import axios from 'axios';
import React, { useEffect, useState } from 'react';

function AllData() {
    const [alldata, setAllData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get("http://localhost:4001/alldata");
                setAllData(res.data.data);
            } catch (err) {
                console.error("Error fetching data:", err);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="container" style={{ padding: '20px' }}>
            <h2 style={{ marginBottom: '20px' }}>All Data</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ backgroundColor: '#f2f2f2' }}>
                        {Object.keys(alldata[0]).map((key) => (
                            <th key={key} style={{ border: '1px solid #ddd', padding: '8px' }}>
                                {key.toUpperCase()}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {alldata.map((item, index) => (
                        <tr key={index}>
                            {Object.values(item).map((value, i) => (
                                <td key={i} style={{ border: '1px solid #ddd', padding: '8px' }}>
                                    {String(value)}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default AllData;
