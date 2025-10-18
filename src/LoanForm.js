import { useState } from "react";

import Modal from "./Modal";
import "./FormStyles.css";

export default function LoanForm() {
const [errorMessage, setErrorMessage] = useState(null);
const [showModal, setShowModal] = useState(false);
const [loanInputs, setLoanInputs] = useState ({
  name: "",
  phoneNumber: "",
  age: "",
  isEmployee: false,
  salaryRange: ""
});

function handleFormSubmit (event) {
  event.preventDefault()
  setErrorMessage(null); 
  if (loanInputs.age < 18 || loanInputs.age > 100) {
setErrorMessage("The Age Is Not Allowed")
  } else if (loanInputs.phoneNumber.length < 10 || loanInputs.phoneNumber.length > 12) {
setErrorMessage("Phone Number Format Is Incorrect")

  }
  setShowModal(true)

}
const btnIsDisabled = 
loanInputs.name === "" || 
loanInputs.phoneNumber === "" || 
loanInputs.age === ""

function handleDivClick () {
  if (showModal) {
    setShowModal(false)
  }
}
  return (

    <div onClick={handleDivClick} className = "flex" style={{flexDirection: "column"}}>
      <form id="loan-form" className = "flex" style={{flexDirection: "column"}} >
        <h1>Requesting a Loan</h1>
        <hr />

        <label>Name:</label>
        <input value={loanInputs.name} onChange={(event) => {
          setLoanInputs({...loanInputs, name: event.target.value})
        }}/>

        <label>Phone Number</label>
        <input value= {loanInputs.phoneNumber} onChange={(event) => {
          setLoanInputs({...loanInputs, phoneNumber: event.target.value})
        }}/>

        <label>Age</label>
        <input value={loanInputs.age} onChange={(event) => {
          setLoanInputs({...loanInputs, age: event.target.value})
        }}/>

        <label>Are you an employee?</label>
        <input checked={loanInputs.isEmployee} onChange={(event) => {
          setLoanInputs({...loanInputs, isEmployee: event.target.checked})
        }} type="checkbox"/>

        
          <>
            <label>Salary:</label>
            <select value={loanInputs.salaryRange} onChange={(event) => {
              setLoanInputs({...loanInputs, salaryRange: event.target.value})
            }}>
              <option>Less Than 500$</option>
              <option>Between 500$ & 2000</option>
              <option>Above 2000</option>
            </select>
          </>
       

        <button
        className={btnIsDisabled ? "disabled" : ""}
        onClick={handleFormSubmit}
          disabled={btnIsDisabled}
          type="submit">
          Submit
        </button>
      </form>
      <Modal errorMessage = {errorMessage} isVisible = {showModal}/>
    </div>
  );
}