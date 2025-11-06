import { Link } from "react-router-dom";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {} from "module";
import api from "../api/api";
function StudentCreate() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState();
  const [formData, setFormData] = useState({
    name: "",
    course: "",
    email: "",
    phone: "",
  });
  const handlechange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    console.log(formData);
    try {
      const response = await api.post("/create-new-post", formData);
      navigate("/");
      consol.log(response);
    } catch (error) {
      if (error.response.status === 422) {
        setErrors(error.response.data.message);
      } else {
        setErrors("something went wrong");
      }
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="card">
        {errors && <div className="alert alert-danger">{errors}</div>}
        <div className="card-header d-flex justify-content-between align-items-center">
          <h4>Add Student List</h4>
          <Link to="/student" className="btn btn-danger">
            Back
          </Link>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handlechange}
              />
            </div>
            <div className="mb-3">
              <label>Course</label>
              <input
                type="text"
                name="course"
                value={formData.course}
                onChange={handlechange}
              />
            </div>
            <div className="mb-3">
              <label>Email</label>
              <input
                type="text"
                name="email"
                value={formData.email}
                onChange={handlechange}
              />
            </div>
            <div className="mb-3">
              <label>Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handlechange}
              />
            </div>
            <div className="mb-3">
              {isSubmitting ? (
                <button type="submit" className="btn btn-primary">
                  Submit
                </button>
              ) : (
                <button type="submit" className="btn btn-primary">
                  create Post
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
export default StudentCreate;
