

import Breadcrumb from "./Components/Breadcrumb/Breadcrumb";
import Header from "./Components/Header";
import MttdMttrOverview from "./Components/MttdMttrOverview";
import Sidebar from "./Components/Sidebar";
import CisoDashboard from "./pages/CisoDashboard/CisoDashboard";



function App() {
  return (

   <>
      <Header />
      <Sidebar />
      <Breadcrumb />  
      <CisoDashboard />
      <MttdMttrOverview />

      jkjjk

      {/* <main
        style={{
          marginTop: "56px",
          marginLeft: "64px",
          padding: "20px",
          minHeight: "calc(100vh - 56px)",
          background: "#154fc4ff",
        }}
      > 
         </main> */}
        {/* Dashboard content goes here */}
     
    </>
    
   
  );
}

export default App;
