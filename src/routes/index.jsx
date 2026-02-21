import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "../Layout";
import Comments from "../pages/Comments/index";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/comments" replace />} />
        <Route path="lists" element={<h1>lists</h1>} />
        <Route path="graph" element={<h1>graph</h1>} />
        <Route path="comments" element={<Comments />} />
        <Route path="messages" element={<h1>messages</h1>} />
        <Route path="users" element={<h1>users</h1>} />
        <Route path="contacts" element={<h1>contacts</h1>} />
        <Route path="settings" element={<h1>settings</h1>} />
        <Route path="info" element={<h1>info</h1>} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
