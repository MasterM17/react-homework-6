import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export const CommentDetails = () => {
  const [details, setDetails] = useState({});

  let { commId } = useParams();

  async function getCommDet() {
    try {
      const response = await axios({
        method: "get",
        url: `https://jsonplaceholder.typicode.com/comments/${commId}`,
      });
      setDetails(response.data);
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
      <h2>{details.name}</h2>
      <h3>{details.email}</h3>
      <p>{details.body}</p>
    </div>
  );
};
