import "./Loader.css";
import logo from "../../assets/logo.png";

export default function Loader() {
  return (
    <div className="loader">

      <div className="loader-content">

        <div className="loader-logo">
          <img
            src={logo}
            alt="Fourth Dimension"
          />
        </div>

        <div className="loading-bar">

          <div className="loading-progress"></div>

        </div>

        <p>Loading Experience...</p>

      </div>

    </div>
  );
}