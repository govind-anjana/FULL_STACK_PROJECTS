import axios from 'axios';
import React, { useEffect, useState } from 'react';

function AllData() {
  const [alldata, setData] = useState([]);

  const handleSubmit = async () => {
    try {
      const res = await axios.get("http://localhost:4003/alldata");
      setData(res.data.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    handleSubmit();
  }, []);

  return (
    <div className="container mt-4">
      <button className="btn btn-primary mb-3" onClick={handleSubmit}>
        Show All Data
      </button>
      <div className="table-responsive">
        <table className="table table-bordered table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>Sr.</th>
              <th>Email</th>
              <th>Password</th>
            </tr>
          </thead>
          <tbody>
            {alldata.map((e, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{e.email}</td>
                <td>{e.password}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AllData;
