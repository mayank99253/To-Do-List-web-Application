const inputBox = document.getElementById("input-box");
const tasklist = document.getElementById("task-list");

function addtask() {
    if (inputBox.value === '') {
        alert("Please Write Something before !!")
    }
    else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        tasklist.appendChild(li);
        let span = document.createElement("span")
        span.innerHTML = "\u00d7"
        li.appendChild(span)
    }
    inputBox.value = '';
    saveData()
}
tasklist.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData()
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData()
    }
},false)
function saveData(){
        localStorage.setItem("data",tasklist.innerHTML);
}
function showData(){
    tasklist.innerHTML=localStorage.getItem("data")
}
showData()