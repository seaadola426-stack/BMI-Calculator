function calculateBMI() {

    let weight = document.getElementById("weight");
    let height = document.getElementById("height");

    let result = document.getElementById("result");
    let status = document.getElementById("status");
    let message = document.getElementById("message");

    if (weight.value == "" || height.value == "") {

        message.innerHTML = "Please Enter Weight and Height";

        result.innerHTML = "";
        status.innerHTML = "";

        return;
    }

    message.innerHTML = "";

    let bmi = Number(weight.value) / (Number(height.value) * Number(height.value));

    result.innerHTML = "Your BMI = " + bmi.toFixed(2);

    if (bmi < 18.5) {

        status.innerHTML = "Underweight 😔";
        status.style.color = "orange";

    }

    else if (bmi >= 18.5 && bmi < 25) {

        status.innerHTML = "Normal 😊";
        status.style.color = "green";

    }

    else if (bmi >= 25 && bmi < 30) {

        status.innerHTML = "Overweight 😐";
        status.style.color = "#ff9800";

    }

    else {

        status.innerHTML = "Obese 😟";
        status.style.color = "red";

    }

    weight.value = "";
    height.value = "";

    weight.focus();

}