let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {

        if (button.classList.contains("clear")) {
            display.value = "";
        }

        else if (button.classList.contains("delete")) {
            display.value = display.value.slice(0, -1);
        }

        else if (button.classList.contains("equals")) {
            try {
                display.value = eval(display.value);
            } catch {
                alert("Invalid Expression");
            }
        }

        else {
            display.value += button.getAttribute("data-value");
        }

    });
});