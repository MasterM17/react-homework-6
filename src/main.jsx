import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App.jsx";
import { Todos } from "./components/Todos.jsx";
import { Posts } from "./components/Posts.jsx";
import { Comments } from "./components/Comments.jsx";
import { CommentDetails } from "./components/CommentDetails.jsx";
import { PostCommDet } from "./components/PostCommDet.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Router>
    <Routes>
      <Route path={"/"} element={<App></App>}>
        <Route path="/todos" element={<Todos></Todos>}></Route>
        <Route path="/posts" element={<Posts></Posts>}></Route>
        <Route path="/comments" element={<Comments></Comments>}></Route>
        <Route
          path="/comments/:commId"
          element={<CommentDetails></CommentDetails>}
        ></Route>
        <Route
          path="/post/:postId"
          element={<PostCommDet></PostCommDet>}
        ></Route>
      </Route>
    </Routes>
  </Router>,
);
