import { useState } from "react";
import "./App.css";

function App() {
  const [showModal, setShowModal] = useState(false);

  const [employeeName, setEmployeeName] = useState("");
  const [basicSalary, setBasicSalary] = useState("");
  const [bonus, setBonus] = useState("");
  const [logo, setLogo] = useState("");

  const [payrollData, setPayrollData] = useState({
    name: "John Doe",
    basic: 50000,
    bonus: 5000,
    net: 55000,
    logo:
      "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (employeeName.trim() === "" || basicSalary.trim() === "") {
      alert("Please fill all required fields");
      return;
    }

    if (isNaN(basicSalary) || (bonus && isNaN(bonus))) {
      alert("Salary fields must be numeric");
      return;
    }

    const basic = Number(basicSalary);
    const extra = bonus ? Number(bonus) : 0;

    // Net salary calculation
    const netSalary = basic + extra;

    setPayrollData({
      name: employeeName,
      basic: basic,
      bonus: extra,
      net: netSalary,
      logo:
        logo ||
        "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
    });

    // Reset fields
    setEmployeeName("");
    setBasicSalary("");
    setBonus("");
    setLogo("");

    // Close modal
    setShowModal(false);
  };

  return (
    <div className="container">
      <button className="add-btn" onClick={() => setShowModal(true)}>
        Add Payroll
      </button>

      {/* Payroll Card */}
      <div className="card">
        <img
          src={payrollData.logo}
          alt="Company Logo"
          className="logo"
        />

        <h2>Payroll Summary</h2>

        <div className="details">
          <p>
            <span>Employee Name:</span> {payrollData.name}
          </p>

          <p>
            <span>Basic Salary:</span> ₹{payrollData.basic}
          </p>

          <p>
            <span>Bonus / Deduction:</span> ₹{payrollData.bonus}
          </p>

          <p className="net">
            <span>Net Salary:</span> ₹{payrollData.net}
          </p>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Add Payroll Details</h2>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Employee Name"
                value={employeeName}
                onChange={(e) => setEmployeeName(e.target.value)}
              />

              <input
                type="text"
                placeholder="Basic Salary"
                value={basicSalary}
                onChange={(e) => setBasicSalary(e.target.value)}
              />

              <input
                type="text"
                placeholder="Bonus / Deduction"
                value={bonus}
                onChange={(e) => setBonus(e.target.value)}
              />

              <input
                type="text"
                placeholder="Company Logo URL"
                value={logo}
                onChange={(e) => setLogo(e.target.value)}
              />

              <div className="modal-buttons">
                <button type="submit">Submit</button>

                <button
                  type="button"
                  className="close-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;