import { useAuth } from "../../hooks/useAuth";

export function Dashboard() {
  const { logoutUser } = useAuth();

  return (
    <>
      <h1>Welcome to Dashboard page</h1>
      <button className="py-3 px-6 bg-red-500 rounded-lg" onClick={logoutUser}>
        Log Out
      </button>
    </>
  );
}
