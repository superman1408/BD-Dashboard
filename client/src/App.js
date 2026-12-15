import React from "react";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

import Authentication from "./components/Authentication/Auth";
import PasswordResetForm from "./components/PasswordReset/PasswordResetForm";
import LOGO from "./assets/Ashkam_Logo.png";
import Navbar from "./components/Navbar/Navbar";
import ProjectWindow from "./components/ProjectWindow/ProjectWindow";
import EntryDetails from "./components/EntryDetails/EntryDetails";
import "bootstrap/dist/css/bootstrap.min.css";
import ViewDetails from "./components/ViewDetails/ViewDetails";
import InventoryDetails from "./components/InventoryDetails/inventory";
import DetailedProjectPage from "./components/DetailedProjectPage/DetailDPR";
import ContractRegister from "./components/ContractRegister/ContractRegister";
import LetterTracker from "./components/LetterTracker/LetterTracker";
import ContractViewDetail from "./components/ContractRegister/ContractViewDetail";
import "./index.css";
import ContractView from "./components/ContractRegister/ContractView";
import Dashboard from "./components/Dashboard/Dashboard";
import CurveDisplay from "./components/CurveDisplay/CurveDisplay";
import InventoryManagement from "./components/InventoryManagement/InventoryManagement";
import ActualScurve from "./components/CurveDisplay/SCurve/ActualScurve";
import Procurement from "./components/Procurement/Procurement";
import Footer from "./components/Footer/Footer";

import DiwaliGif from "./assets/favicon1.gif";
import faviconGif from "./assets/favicon.gif";
import Fab from "@mui/material/Fab";

const App = () => {
  const user = JSON.parse(localStorage.getItem("profile"));

  return (
    <BrowserRouter>
      <header>
        <div
          style={{
            display: {
              xs: "0",
              sm: "600",
            },
            justifyContent: "space-evenly",
            padding: "10px 0px 0px 10px",
          }}
        >
          <img src={LOGO} alt="logo" style={{ width: "185px" }} />
          {/* <Fab
            onClick={fireCrackers}
            sx={{
              position: "absolute",
              top: 20,
              left: 180,
              backgroundColor: "transparent",
              boxShadow: "none",
              width: 100,
              height: 150,
              cursor: "default",
              pointerEvents: "none",

              "&:hover": {
                backgroundColor: "transparent",
                boxShadow: "none",
              },
            }}
          >
            <img
              src={DiwaliGif} // or {DiwaliGif} if imported
              alt="Fireworks"
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
          </Fab> */}
        </div>
        {/* )} */}
      </header>

      <Navbar />
      <div>
        <Routes>
          <Route
            path="/"
            exact
            element={user ? <ProjectWindow /> : <Navigate to="/auth" />}
          />
          {/* <Route path="/auth" exact element={!user && <Authentication />} /> */}
          <Route path="/auth" exact element={<Authentication />} />
          <Route path="/auth/reset" exact element={<PasswordResetForm />} />

          <Route path="/projectwindow" exact element={<ProjectWindow />} />

          <Route path="/dashboard/:id" exact element={<Dashboard />} />

          <Route path="/:id/viewdetails" exact element={<ViewDetails />} />

          <Route
            path="/:date/detailedprojectpage"
            element={<DetailedProjectPage />}
          />
          <Route path="/entrydetails/:id" element={<EntryDetails />} />
          <Route
            path="/contractregister"
            exact
            element={<ContractRegister />}
          />
          <Route path="/:id/inventory" exact element={<InventoryDetails />} />
          <Route
            path="/contractviewdetails"
            exact
            element={<ContractViewDetail />}
          />
          <Route path="/:id/contractview" exact element={<ContractView />} />
          {/* <Route
            path="/detailedprogress"
            exact
            // element={<DetailedProgress />}
          /> */}

          <Route path="lettertracker" exact element={<LetterTracker />} />

          <Route
            path="/inventorymanagement"
            exact
            element={<InventoryManagement />}
          />

          <Route path="/scurve" exact element={<CurveDisplay />} />

          <Route path="/actualscurve" exact element={<ActualScurve />} />

          <Route path="/procurement" exact element={<Procurement />} />
        </Routes>

        {/* <Fab
          // onClick={fireCrackers}
          sx={{
            position: "fixed",
            bottom: 50,
            right: 20,
            backgroundColor: "transparent",
            boxShadow: "none",
            width: 150,
            height: 150,
            "&:hover": {
              // backgroundColor: "transparent",
            },
          }}
        >
          <img
            src={faviconGif} // or {DiwaliGif} if imported
            alt="Fireworks"
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
        </Fab> */}
      </div>

      <div className="wave"></div>
      <div className="wave"></div>
      <div className="wave"></div>
      <div className="wave"></div>
      <div className="wave"></div>
      <div className="wave"></div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {/* <footer
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            backgroundColor: "#11224a",
            fontFamily: "Roboto",
            color: "white",
            width: "100%", // Ensures footer stretches across the entire width
            textAlign: "center",
            padding: "0", // Add some padding for better appearance
          }}
        >
          ©️ 2024 ASHKAM ENERGY PRIVATE LIMITED. All rights reserved.
        </footer> */}
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
