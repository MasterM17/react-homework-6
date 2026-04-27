import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export const PostCommDet = () => {
  const [details, setDetails] = useState([]);

  let { postId } = useParams();

  async function getCommDet() {
    try {
      const response = await axios({
        method: "get",
        url: `https://jsonplaceholder.typicode.com/comments?postId=${postId}`,
      });
      setDetails(response.data);
    //   console.log(response);
    } catch (err) {
      console.log(err.message);
    }
  }

  useEffect(() => {
    getCommDet();
  }, []);
  return (
    <div id="comment-details">
      <h2>Details</h2>
      {details.map((det) => {
        return (
          <div key={det.id}>
            <p>{det.name}</p>
            <p>{det.email}</p>
            <p>{det.body}</p>
          </div>
        );
      })}
    </div>
  );
};
