const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let firstNum = "";
let operator = "";
let secondNum = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    switch (value) {
      case "C":
        firstNum = "";
        operator = "";
        secondNum = "";
        display.value = "";
        break;

      case "+":
      case "-":
      case "X":
      case "/":
        if (firstNum !== "") {
          operator = value;
          display.value = operator;
        }
        break;

      case "=":
        if (firstNum !== "" && operator !== "" && secondNum !== "") {
          const result = calculate(
            Number(firstNum),
            Number(secondNum),
            operator
          );
          display.value = result;
          firstNum = result.toString();
          operator = "";
          secondNum = "";
        }
        break;

      default:
        if (operator === "") {
          firstNum += value;
          display.value = firstNum;
        } else {
          secondNum += value;
          display.value = secondNum;
        }
        break;
    }
  });
});

function calculate(num1, num2, op) {
  let result;

  switch (op) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "X":
      result = num1 * num2;
      break;
    case "/":
      result = num2 === 0 ? "Error" : num1 / num2;
      break;
    default:
      result = "Error";
  }

  return result;
}
