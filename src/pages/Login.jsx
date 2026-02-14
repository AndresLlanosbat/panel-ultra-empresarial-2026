
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="backdrop-blur-xl bg-white/30 dark:bg-gray-800/40 
                      p-10 rounded-3xl shadow-2xl w-96 border border-white/40">
        <h2 className="text-3xl font-bold mb-6 text-center text-white">Login Premium</h2>
        <input className="w-full p-3 mb-4 rounded-xl bg-white/60" placeholder="Usuario" />
        <input type="password" className="w-full p-3 mb-6 rounded-xl bg-white/60" placeholder="Clave" />
        <button
          onClick={() => navigate("/dashboard")}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 
                     text-white p-3 rounded-xl hover:scale-105 transition"
        >
          Ingresar
        </button>
      </div>
    </div>
  );
}
