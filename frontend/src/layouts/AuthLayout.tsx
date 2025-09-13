import { Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow">
        <Outlet />
      </div>
    </div>
  );
}
