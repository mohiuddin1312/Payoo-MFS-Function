document
  .getElementById("btn-add-money")
  .addEventListener("click", function (event) {
    event.preventDefault();

    const addMoney = getInputFieldValueById("input-add-money");
    const pinNumber = getInputFieldValueById("input-pin-number");
    console.log("add money with paramiter", addMoney);
    console.log("pin Number with paramiter", pinNumber);

    // const addMoney = getInputFieldValueById();
    // console.log("add money value", addMoney);

    // const addMoney = document.getElementById("input-add-money").value;
    // const addMoneyNumber = parseFloat(addMoney);
    // const pinNumber = document.getElementById("input-pin-number").value;
    // console.log(addMoney, pinNumber);
    // // wrong way to verify pinNumber

    // if (pinNumber === "1234") {
    //   const balance = document.getElementById("account-balance").innerText;
    //   const balanceNumber = parseFloat(balance);
    //   const newBalance = balanceNumber + addMoneyNumber;

    //   document.getElementById("account-balance").innerText = newBalance;
    // } else {
    //   alert("Failed to addd money");
    // }
    // getInputFieldValueById();
    // console.log("addMoney clicked");
  });
