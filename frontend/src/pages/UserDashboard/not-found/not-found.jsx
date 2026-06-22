import "./not-found.css";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="not-found-wrapper">
      <div className="not-found-card">
        <div className="not-found-icon-row">
          <AlertCircle size={32} color="#ef4444" />
          <h1 className="not-found-title">404 Page Not Found</h1>
        </div>
        <p className="not-found-msg">Did you forget to add the page to the router?</p>
        <a href="/" className="not-found-btn">Go Home</a>
      </div>
    </div>
  );
}
