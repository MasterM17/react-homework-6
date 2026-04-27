import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export const Comments = () => {
  const [comments, setComments] = useState(undefined);
  const [editComments, setEditComments] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/comments")
      .then((res) => setComments(res.data))
      .catch((err) => alert(err));
  }, []);

  async function deleteItem(commId) {
    try {
      const deletedItem = await axios.delete(
        "https://jsonplaceholder.typicode.com/comments/" + commId,
      );
      alert(deletedItem.status);
      setComments([...comments.filter((comment) => comment.id !== commId)]);
    } catch (err) {
      alert(err.message);
    }
  }

  function editItem(comm) {
    setEditComments(comm.body);
    setSelectedId(comm.id);
  }

  async function saveEdit(e) {
    e.preventDefault();
    try {
      const response = await axios({
        method: "patch",
        url: `https://jsonplaceholder.typicode.com/comments/${selectedId}`,
      });
      alert(`Status: ${response.status}`);
      setComments(
        comments.map((comm) =>
          comm.id === selectedId ? { ...comm, body: editComments } : comm,
        ),
      );
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div id="comments">
      <form onSubmit={saveEdit}>
        <label>Edit comment</label>
        <input
          type="text"
          value={editComments}
          onChange={(e) => setEditComments(e.target.value)}
        />
        <button type="submit">Save</button>
      </form>
      <h2>
        {comments && (
          <table border={1}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Body</th>
                <th>Options</th>
              </tr>
            </thead>
            <tbody>
              {comments.map((comm) => {
                return (
                  <tr key={comm.id}>
                    <td>{comm.id}</td>
                    <td>{comm.name}</td>
                    <td>{comm.email}</td>
                    <td>
                      {comm.body.substring(0, 50)}
                      <Link to={`/comments/${comm.id}`}>...More</Link>
                    </td>
                    <td>
                      <button
                        onClick={() => {
                          deleteItem(comm.id);
                        }}
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => {
                          editItem(comm);
                        }}
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </h2>
    </div>
  );
};
