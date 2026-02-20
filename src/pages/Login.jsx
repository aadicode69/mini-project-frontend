import { Link } from "react-router-dom"

function Login() {
  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
        }

        .login-container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
          padding: 20px;
        }

        .login-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          padding: 60px 50px;
          border-radius: 25px;
          width: 100%;
          max-width: 450px;
          border: 1px solid rgba(255,255,255,0.1);
          box-shadow: 0 30px 70px rgba(0,0,0,0.5);
          animation: fadeIn 0.8s ease-in-out;
        }

        .login-card h2 {
          text-align: center;
          margin-bottom: 30px;
          font-size: 32px;
          font-weight: 700;
          background: linear-gradient(90deg, #00f5d4, #00bbf9);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-size: 14px;
          color: #ccc;
        }

        .form-group input {
          width: 100%;
          padding: 14px 16px;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.2);
          background: rgba(255,255,255,0.08);
          color: white;
          font-size: 14px;
          outline: none;
          transition: 0.3s;
        }

        .form-group input:focus {
          border-color: #00f5d4;
          box-shadow: 0 0 15px rgba(0,245,212,0.4);
        }

        .login-btn {
          width: 100%;
          padding: 14px;
          border-radius: 40px;
          border: none;
          background: linear-gradient(90deg, #00f5d4, #00bbf9);
          font-weight: 600;
          font-size: 16px;
          cursor: pointer;
          transition: 0.3s;
          box-shadow: 0 10px 25px rgba(0,245,212,0.4);
        }

        .login-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 15px 35px rgba(0,245,212,0.6);
        }

        .extra-links {
          text-align: center;
          margin-top: 20px;
          font-size: 14px;
          color: #aaa;
        }

        .extra-links a {
          color: #00f5d4;
          text-decoration: none;
          font-weight: 500;
        }

        .extra-links a:hover {
          text-decoration: underline;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 500px) {
          .login-card {
            padding: 40px 25px;
          }
        }
      `}</style>

      <div className="login-container">
        <div className="login-card">
          <h2>Welcome Back</h2>

          <form>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="Enter your email" />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="Enter your password" />
            </div>

            <button className="login-btn">Login</button>
          </form>

          <div className="extra-links">
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Login