import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export const Posts = () => {
  const [posts, setPosts] = useState([]);

  async function getPosts() {
    // axios
    //   .get("https://jsonplaceholder.typicode.com/posts")
    //   .then((res) => setPosts(res.data))
    //   .catch((err) => console.log(err));

    try {
      const response = await axios({
        method: "get",
        url: "https://jsonplaceholder.typicode.com/posts",
      });
      setPosts(response.data);
    } catch (error) {
      console.log(error.message);
    }
  }

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <div id="posts">
      <table border={1}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Body</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => {
            return (
              <tr key={post.id}>
                <td>{post.id}</td>
                <td>{post.title}</td>
                <td>
                  {post.body.substring(0, 20)}
                  <Link to={`/post/${post.id}`}>...More</Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
