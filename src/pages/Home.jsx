import { Link } from "react-router-dom"

function Home() {
  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
        }

        .home-container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
          padding: 20px;
        }

        .home-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          padding: 70px 60px;
          border-radius: 25px;
          text-align: center;
          max-width: 750px;
          width: 100%;
          border: 1px solid rgba(255,255,255,0.1);
          box-shadow: 0 30px 70px rgba(0,0,0,0.5);
          animation: fadeIn 1s ease-in-out;
        }

        .home-card h1 {
          font-size: 56px;
          font-weight: 800;
          background: linear-gradient(90deg, #00f5d4, #00bbf9);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 20px;
        }

        .home-card p {
          color: #ccc;
          font-size: 18px;
          margin-bottom: 40px;
          line-height: 1.6;
        }

        .btn-group {
          display: flex;
          justify-content: center;
          gap: 20px;
          flex-wrap: wrap;
        }

        .btn-primary {
          padding: 14px 34px;
          border-radius: 40px;
          background: linear-gradient(90deg, #00f5d4, #00bbf9);
          color: #111;
          text-decoration: none;
          font-weight: 600;
          transition: 0.3s ease;
          box-shadow: 0 10px 25px rgba(0,245,212,0.4);
        }

        .btn-primary:hover {
          transform: translateY(-4px);
          box-shadow: 0 15px 35px rgba(0,245,212,0.6);
        }

        .btn-secondary {
          padding: 14px 34px;
          border-radius: 40px;
          border: 2px solid #00f5d4;
          color: #00f5d4;
          text-decoration: none;
          font-weight: 600;
          transition: 0.3s ease;
        }

        .btn-secondary:hover {
          background: #00f5d4;
          color: #111;
          transform: translateY(-4px);
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 768px) {
          .home-card h1 {
            font-size: 36px;
          }

          .home-card {
            padding: 50px 30px;
          }
        }
      `}</style>

      <div className="home-container">
        <div className="home-card">
          <h1>Build Stunning Frontends</h1>
          <p>
            Create premium, scalable, and modern React applications 
            with beautiful UI, smooth animations, and powerful architecture.
          </p>

          <div className="btn-group">
            <Link to="/signup" className="btn-primary">
              Get Started
            </Link>
            <Link to="/login" className="btn-secondary">
              Login
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home