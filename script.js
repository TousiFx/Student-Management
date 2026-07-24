const inputData = document.getElementById("input-data");
const inputMarks = document.getElementById("input-marks");
const addBtn = document.getElementById("btn");
const ulist = document.getElementById("list");

const totalStdEl = document.getElementById("total-std");
const highMarkEl = document.getElementById("high-mark");
const lowMarkEl = document.getElementById("low-mark");
const avgMarEl = document.getElementById("avg-mar");
const passStdEl = document.getElementById("pass-std");
const failStdEl = document.getElementById("fail-std");

let marks = [];
const PASS_LIMIT = 40;

addBtn.addEventListener("click", (event) => {
  event.preventDefault();

  const nameInput = inputData.value.trim().charAt(0).toUpperCase();
  const numInput = Number(inputMarks.value.trim());

  if (
    nameInput !== "" &&
    !isNaN(numInput) &&
    numInput >= 0 &&
    numInput <= 100
  ) {
    const addList = document.createElement("li");
    const delBtn = document.createElement("button");

    addList.className = "list-id";
    delBtn.className = "del-btn";
    delBtn.innerText = "X";

    addList.textContent = `${nameInput} : ${numInput}`;
    addList.appendChild(delBtn);
    ulist.appendChild(addList);

    const students = {
      Name: nameInput,
      Marks: numInput,
    };

    marks.push(students);

    delBtn.dataset.index = marks.length - 1;

    inputData.value = "";
    inputMarks.value = "";

    delBtn.addEventListener("click", (event) => {
      const indexToRemove = Number(event.target.dataset.index);

      marks.splice(indexToRemove, 1);

      addList.remove();

      document.querySelectorAll(".del-btn").forEach((btn, index) => {
        btn.dataset.index = index;
      });

      totalStatistics();
    });

    totalStatistics();
  } else {
    alert("Marks must be between 0 and 100.");
  }
});

function totalStatistics() {
  const allMarks = marks.map((student) => student.Marks);

  let maxMark = Math.max(...allMarks);
  let minMark = Math.min(...allMarks);

  totalStdEl.innerText = marks.length;
  highMarkEl.innerText = marks.length > 0 ? maxMark : 0;
  lowMarkEl.innerText = marks.length > 0 ? minMark : 0;

  arerageStr();
}

function arerageStr() {
  const simpleNumbersArray = marks.map((student) => student.Marks);

  const totalSum = simpleNumbersArray.reduce((sum, num) => sum + num, 0);

  const average =
    simpleNumbersArray.length > 0 ? totalSum / simpleNumbersArray.length : 0;

  avgMarEl.innerText = Math.round(average);

  const passCount = simpleNumbersArray.filter(
    (mark) => mark >= PASS_LIMIT,
  ).length;

  const failCount = simpleNumbersArray.filter(
    (mark) => mark < PASS_LIMIT,
  ).length;

  passStdEl.innerText = passCount;
  failStdEl.innerText = failCount;
}
