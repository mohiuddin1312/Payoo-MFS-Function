document
  .getElementById("btn-add-money")
  .addEventListener("click", function (event) {
    event.preventDefault();

    const addMoney = getInputFieldValueById("input-add-money");
    const pinNumber = getInputFieldValueById("input-pin-number");
    if (isNaN(addMoney)) {
      alert("Failed to add Money");
      return;
    }
    // worng way to varify donot try it at your serious website
    if (pinNumber === 1234) {
      const balance = getTextFieldValueById("account-balance");
      const newBalance = balance + addMoney;
      document.getElementById("account-balance").innerText = newBalance;

      // add to transactioon history
      const p = document.createElement("p");
      p.innerText = `Added:${addMoney} Tk. Balance: ${newBalance}`;
      console.log(p);

      //   should be a common function
      document.getElementById("transaction-container").appendChild(p);
    } else {
      alert("Fail to add Money! Please try again");
    }
  });
