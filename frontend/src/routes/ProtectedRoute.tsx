import { Navigate, Outlet } from "react-router-dom"
import { useAppSelector } from "../app/hooks"

export default function ProtectedRoute() {
  const { user, verifying } = useAppSelector(s => s.auth)

  if (verifying) return <div>Loading...</div>
  if (!user) return <Navigate to="/" />

  return <Outlet />
}
