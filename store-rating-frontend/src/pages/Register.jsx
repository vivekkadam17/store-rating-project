import { useState } from "react";
import api from "../services/api";

function Register() {
  const [form, setForm] =
    useState({
      name: "",
      email: "",
      address: "",
      password: "",
    });

  const register = async () => {
    try {
      await api.post(
        "/auth/register",
        form
      );

      alert(
        "Registered Successfully"
      );
    } catch {
      alert("Error");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Register</h2>

      <input
        className="form-control mb-2"
        placeholder="Name"
        onChange={(e) =>
          setForm({
            ...form,
            name: e.target.value,
          })
        }
      />

      <input
        className="form-control mb-2"
        placeholder="Email"
        onChange={(e) =>
          setForm({
            ...form,
            email: e.target.value,
          })
        }
      />

      <input
        className="form-control mb-2"
        placeholder="Address"
        onChange={(e) =>
          setForm({
            ...form,
            address:
              e.target.value,
          })
        }
      />

      <input
        type="password"
        className="form-control mb-2"
        placeholder="Password"
        onChange={(e) =>
          setForm({
            ...form,
            password:
              e.target.value,
          })
        }
      />

      <button
        className="btn btn-success"
        onClick={register}
      >
        Register
      </button>
    </div>
  );
}

export default Register;