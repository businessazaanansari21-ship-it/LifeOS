function setGreeting() {

    const hour = new Date().getHours();

    let greeting;

    if (hour < 12) {
        greeting = "Good morning.";
    } else if (hour < 18) {
        greeting = "Good afternoon.";
    } else {
        greeting = "Good evening.";
    }

    document.getElementById("greeting").textContent = greeting;
}

function completeTask() {

    document.getElementById("nextTask").textContent =
        "Task completed. Nice work.";

}

function runCommand() {

    const input = document.getElementById("commandInput");
    const response = document.getElementById("response");

    const command = input.value.trim();

    if (!command) {
        response.textContent = "Tell me what you need.";
        return;
    }

    response.textContent =
        "I received: " + command +
        ". The LifeOS intelligence layer is coming next.";

    input.value = "";
}

setGreeting();
