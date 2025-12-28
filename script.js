const countDiv = document.getElementById("count");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const clearBtn = document.getElementById("clearBtn");
const errorDiv = document.getElementById("error");

let count = 0;

incrementBtn.addEventListener("click", () => {
    count++;
    countDiv.innerHTML = count;
    errorDiv.style.display = "none";

    if (count > 1) {
        clearBtn.style.display = "block";
    }
});

decrementBtn.addEventListener("click", () => {
    if (count === 0) {
        errorDiv.style.display = "block";
    } else {
        count--;
        countDiv.innerHTML = count;
        errorDiv.style.display = "none";

        if (count === 0) {
            clearBtn.style.display = "none";
        }
    }
});

clearBtn.addEventListener("click", () => {
    count = 0;
    countDiv.innerHTML = count;
    clearBtn.style.display = "none";
    errorDiv.style.display = "none";
});
