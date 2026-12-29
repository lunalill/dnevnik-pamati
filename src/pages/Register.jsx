import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);
    try {
      await register(name, email, password);
      navigate("/dashboard");
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section max-w-md mt-10">
      <div className="card">
        <h2 className="text-3xl mb-6 text-center font-serif font-bold text-brand">Регистрация</h2>
        {errorMsg && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">{errorMsg}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1 text-text-muted">Ваше имя</label>
            <input type="text" required className="input-field" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm mb-1 text-text-muted">Email</label>
            <input type="email" required className="input-field" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm mb-1 text-text-muted">Пароль</label>
            <input type="password" required className="input-field" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          
          <div className="flex items-start gap-2 text-sm text-text-muted">
            <input type="checkbox" required className="mt-1 accent-brand" />
            <span>
              Я даю согласие на обработку моих персональных данных в соответствии с{" "}
              <Link to="/privacy" target="_blank" className="text-brand underline">
                Политикой обработки персональных данных
              </Link>
            </span>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
            {loading ? "Создание..." : "Создать аккаунт"}
          </button>
        </form>
        <p className="text-sm text-center mt-4 text-text-muted">
          Уже есть аккаунт? <Link to="/login" className="text-brand font-medium hover:underline">Войти</Link>
        </p>
      </div>
    </div>
  );
}