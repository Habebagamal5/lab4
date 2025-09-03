import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../Components/Sidebar";

export default function Shop() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <section style={{ width: "75%", padding: "10px" }}>
        <Outlet />
      </section>
    </div>
  );
}
