import "./breadcrumb.css";

const Breadcrumb = () => {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <span>Account</span>
      <span className="separator">/</span>
      <span>Dashboards</span>
      <span className="separator">/</span>
      <span className="active">CISO Dashboard</span>
    </nav>
  );
};

export default Breadcrumb;
