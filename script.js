const userColor = prompt("Введите название цвета (например: red, blue, green): ");
const title = document.getElementById("color-title")
const colors = ["red", "blue", "yellow", "green", "purple", "orange", "black", "pink"];
if (colors.includes(userColor)) {
    document.body.style.backgroundColor = userColor;
    title.innerText = "Фон изменён на " + userColor;
}else{
    alert("Ошибка! Введите корректный цвет");
}
const redLamp = document.getElementById("red");
const yellowLamp = document.getElementById("yellow");
const greenLamp = document.getElementById("green");
const message = document.getElementById("message");
const answer = prompt("Введите цвет (Красный, Желтый, Зеленый):")
if (answer === "красный") {
    redLamp.style.backgroundColor = "red";
    message.innerText = "STOP";
    message.style.color = "red";
} else if (answer === "желтый") {
    yellowLamp.style.backgroundColor = "yellow";
    message.innerText = "WAIT";
    message.style.color = "yellow";
} else if (answer === "зеленый") {
    greenLamp.style.backgroundColor = "green";
    message.innerText = "GO";
    message.style.color = "green";
} else {
    alert("Неверный сигнал! Введите: Красный, Желтый или Зеленый");
}