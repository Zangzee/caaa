import { Outlet } from "react-router-dom";
import Sidebar from "./component/Sidebar";

export default function Admin() {
  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1 p-4">
        <Outlet /> 
      </div>
    </div>
  );
}
