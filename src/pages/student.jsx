import { useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import { useState } from "react";
import { Modal } from "bootstrap";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function StudentList() {
  const [isloading, isSetloading] = useState(false);
  const [allpost, setAllpost] = useState([]);
  const [deleteid, setDeleteid] = useState(0);
  useEffect(() => {
    getAllPost();
  }, []);
  const getAllPost = async () => {
    isSetloading(true);
    try {
      const response = await api.get("/get-all-post");
      console.log(response);
      setAllpost(response.data.allpost);
    } catch (error) {
      console.log(error);
    } finally {
      isSetloading(false);
    }
  };
  const deleteModal = (id) => {
    setDeleteid(id);
  };
  const deletepost = async () => {
    const response = await api.post("/delete-post", { deleteid });

    getAllPost();
    const modalEl = document.getElementById("deleteModal");
    if (!modalEl) {
      console.error("Modal element with ID 'deleteModal' not found");
      return;
    }
    const modal = Modal.getOrCreateInstance(modalEl);
    modal.hide();
  };

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-12">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-item-center">
              <h4>Student List</h4>
              <Link to="/students/creates" className="btn btn-primary">
                Add Student
              </Link>
            </div>
            <div className="card-body">
              {isloading ? (
                <center>Loading...</center>
              ) : (
                <table className="table table-stripped table-bordered">
                  <thead className="table-dark">
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Course</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Edit</th>
                      <th>Delete</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allpost.map((item, index) => (
                      <tr key={item.id}>
                        <td>{index + 1}</td>
                        <td>{item.name}</td>
                        <td>{item.course}</td>
                        <td>{item.email}</td>
                        <td>{item.phone}</td>
                        <td>
                          <Link
                            to={`/edit-post/${item.id}`}
                            className="btn btn-success"
                          >
                            Edit
                          </Link>
                        </td>
                        <td>
                          <button
                            className="btn btn-danger"
                            data-bs-toggle="modal"
                            data-bs-target="#deleteModal"
                            onClick={() => deleteModal(item.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* Delete Confirmation Modal */}
      <div
        className="modal fade"
        id="deleteModal"
        tabIndex="-1"
        aria-labelledby="deleteModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content  text white">
            <div className="modal-header">
              <h5 className="modal-title" id="deleteModalLabel">
                Confirm Delete
              </h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
            <div className="modal-body">
              Are you sure you want to delete this post? This action cannot be
              undone.
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={deletepost}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default StudentList;
