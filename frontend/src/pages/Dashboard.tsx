import { useAppDispatch, useAppSelector } from "../app/hooks"
import { logoutUser } from "../features/auth/authSlice"
import { useNavigate } from "react-router-dom"

export default function Dashboard() {
  const { user } = useAppSelector(s => s.auth)
  const dispatch = useAppDispatch()
  const nav = useNavigate()

  function handleLogout() {
    dispatch(logoutUser()).then(() => nav("/"))
  }

  return (
    <div style={{ padding: 40 }}>
      <h2>Welcome {user?.name}</h2>
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}
