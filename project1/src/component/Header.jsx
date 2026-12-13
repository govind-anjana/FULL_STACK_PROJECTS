import React from "react";

function Header() {
  return (
    <div className="container-fluid border border-3 p-2 d-flex justify-content-between align-items-center bg-dark header">
      <div className="border w-50 h-25">
        <img
          src="https://www.appliedforensicresearchsciences.in/static/media/logo.ef0fed08cf16761e6311.png" alt="loading" 
        />
        <span>applied forensic research sciences</span>
      </div>
      <div className="text-light">sidebar</div>
    </div>
  );
}

export default Header;
