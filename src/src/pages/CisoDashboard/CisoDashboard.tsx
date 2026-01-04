import "./cisoDashboard.css";
import AccountOverview from "../../widgets/AccountOverview/AccountOverview";

const CisoDashboard = () => {
  return (
    <div className="dashboard-container">
      <AccountOverview />
      {/* Next widgets will come here */} 
    </div>
  );
};

export default CisoDashboard;
