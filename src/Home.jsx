import React, { useState, useEffect } from "react";
import Table from "react-bootstrap/Table";
import { createToDo, getStudentData, deleteStudent, updateStudent } from "./services/allapi";

const Home = () => {
  const [input, setInputVal] = useState("");
  const [inputtable, setInputTable] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    getStudent();
  }, []);

  const getStudent = async () => {
    let apiResponse = await getStudentData();
    if (apiResponse.status === 200) {
      setInputTable(apiResponse.data);
    } else {
      alert("Something went wrong");
    }
  };

  const onAddClick = async () => {
    let reqBody = { student: input };

    let apiResponse = await createToDo(reqBody);

    if (apiResponse.status === 201) {
      alert("Successfully added");
      setInputVal("");
      getStudent();
    } else {
      alert("Something went wrong");
    }
  };

  const onEditClick = (student) => {
    setEditId(student.id);
    setInputVal(student.student);
  };

  const onUpdateClick = async () => {
    let reqBody = { student: input };

    let apiResponse = await updateStudent(editId, reqBody);

    if (apiResponse.status === 200) {
      alert("Successfully Updated");
      setEditId(null);
      setInputVal("");
      getStudent();
    } else {
      alert("Something went wrong");
    }
  };

  const onDelete = async (id) => {
    let apiResponse = await deleteStudent(id);
    if (apiResponse.status === 200) {
      alert("Successfully Deleted");
      getStudent();
    } else {
      alert("Something went wrong");
    }
  };

  return (
    <div>
      <h1 className="text-center mt-3" style={{ color: "white" }}>
        Student Management
      </h1>

      <div className="d-flex justify-content-center mt-5 gap-5">
        <input
          value={input}
          onChange={(e) => setInputVal(e.target.value)}
          type="text"
          placeholder="Enter student name"
          className="form-control w-50"
        />

        {editId ? (
          <button onClick={onUpdateClick} className="btn btn-warning">
            Update
          </button>
        ) : (
          <button onClick={onAddClick} className="btn btn-danger">
            Add Student
          </button>
        )}
      </div>

      <Table striped bordered hover className="container mt-5">
        <thead>
          <tr>
            <th>Index</th>
            <th>Student Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {inputtable.length > 0 ? (
            <>
              {inputtable.map((item, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{item.student}</td>
                  <td>
                    <button
                      onClick={() => onEditClick(item)}
                      className="btn btn-warning me-2"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => onDelete(item.id)}
                      className="btn btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </>
          ) : (
            <h1>No Student data</h1>
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default Home;
