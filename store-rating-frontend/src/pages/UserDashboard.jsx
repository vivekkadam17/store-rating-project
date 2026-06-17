import { useEffect, useState } from "react";
import api from "../services/api";

function UserDashboard() {
  const [stores, setStores] =
    useState([]);

  useEffect(() => {
    api
      .get("/stores")
      .then((res) =>
        setStores(res.data)
      );
  }, []);

  return (
    <div className="container mt-4">
      <h2>Stores</h2>

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Address</th>
            <th>Rating</th>
          </tr>
        </thead>

        <tbody>
          {stores.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.address}</td>
              <td>
                {
                  s.averageRating
                }
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserDashboard;