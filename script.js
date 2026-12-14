/* =====================================
   MSU-SULU ACADEMIC GUIDE
   COMPLETE JAVASCRIPT
===================================== */

const subjects = [

    // BSIT - 1ST YEAR - 1ST SEMESTER
    {
        program: "BSIT",
        year: "1",
        semester: "1",
        code: "IT 101",
        title: "Introduction to Computing",
        units: 3
    },
    {
        program: "BSIT",
        year: "1",
        semester: "1",
        code: "IT 102",
        title: "Computer Programming 1",
        units: 3
    },

    // BSCS - 1ST YEAR - 1ST SEMESTER
    {
        program: "BSCS",
        year: "1",
        semester: "1",
        code: "CS 101",
        title: "Introduction to Computer Science",
        units: 3
    },
    {
        program: "BSCS",
        year: "1",
        semester: "1",
        code: "CS 102",
        title: "Fundamentals of Programming",
        units: 3
    }

];

/* =====================================
   LOAD SAVED RECORDS
===================================== */

let records = {};

try {
    records = JSON.parse(
        localStorage.getItem("msuAcademicRecords")
    ) || {};
} catch (error) {
    records = {};
}

function saveRecords() {
    localStorage.setItem(
        "msuAcademicRecords",
        JSON.stringify(records)
    );
}

function getRecord(key) {
    return records[key] || {
        completed: false,
        grade: ""
    };
}

/* =====================================
   DISPLAY SUBJECTS
===================================== */

function displaySubjects(program, year, semester) {

    const list = document.getElementById("subjectList");

    const filteredSubjects = subjects.filter(function(subject) {
        return subject.program === program &&
               subject.year === year &&
               subject.semester === semester;
    });

    list.innerHTML = "";

    if (filteredSubjects.length === 0) {
        list.innerHTML =
            "<p>No sample subjects are available for this selection.</p>";

        updateSummary(program);
        return;
    }

    filteredSubjects.forEach(function(subject) {

        const key = program + ":" + subject.code;
        const record = getRecord(key);

        const item = document.createElement("div");
        item.className = "subject-item";

        if (record.completed) {
            item.classList.add("completed");
        }

        item.innerHTML = `
            <strong>${subject.code}</strong>

            <p>${subject.title}</p>

            <p>${subject.units} Units</p>

            <div class="subject-controls">

                <label>
                    <input
                        type="checkbox"
                        data-code="${subject.code}"
                        ${record.completed ? "checked" : ""}
                    >
                    Completed
                </label>

                <input
                    type="number"
                    min="1"
                    max="5"
                    step="0.25"
                    placeholder="Grade"
                    data-grade="${subject.code}"
                    value="${record.grade}"
                >

            </div>
        `;

        list.appendChild(item);

    });

    updateSummary(program);
}

/* =====================================
   VIEW SUBJECTS BUTTON
===================================== */

document.addEventListener("DOMContentLoaded", function() {

    const button = document.getElementById("showSubjects");

    button.addEventListener("click", function() {

        const program = document.getElementById("program").value;
        const year = document.getElementById("year").value;
        const semester = document.getElementById("semester").value;

        if (program === "") {
            alert("Please select your program!");
            return;
        }

        displaySubjects(program, year, semester);

    });

    /* =====================================
       SAVE COMPLETED SUBJECTS
    ===================================== */

    document.getElementById("subjectList")
    .addEventListener("change", function(event) {

        const code = event.target.dataset.code;

        if (!code) return;

        const program = document.getElementById("program").value;
        const key = program + ":" + code;

        const record = getRecord(key);

        record.completed = event.target.checked;

        records[key] = record;

        saveRecords();

        displaySubjects(
            program,
            document.getElementById("year").value,
            document.getElementById("semester").value
        );

    });

    /* =====================================
       SAVE GRADES
    ===================================== */

    document.getElementById("subjectList")
    .addEventListener("input", function(event) {

        const code = event.target.dataset.grade;

        if (!code) return;

        const grade = event.target.value;

        if (grade !== "" &&
            (Number(grade) < 1 || Number(grade) > 5)) {

            event.target.setCustomValidity(
                "Please enter a grade between 1 and 5."
            );

            event.target.reportValidity();
            return;
        }

        event.target.setCustomValidity("");

        const program = document.getElementById("program").value;
        const key = program + ":" + code;

        const record = getRecord(key);

        record.grade = grade;

        records[key] = record;

        saveRecords();

        updateSummary(program);

    });

    /* =====================================
       CHANGE PROGRAM BUTTON
    ===================================== */

    document.getElementById("changeProgram")
    .addEventListener("click", function() {

        document.getElementById("program").value = "";

        document.getElementById("subjectList").innerHTML =
            "<p>Please select your program first.</p>";

        document.getElementById("gpa").textContent = "--";

        document.getElementById("progress").textContent = "0%";

        document.getElementById("progressFill").style.width = "0%";

        document.getElementById("progressText").textContent =
            "Select a program to begin.";

    });

    console.log("MSU-Sulu Academic Guide is ready!");

});

/* =====================================
   GPA AND ACADEMIC PROGRESS
===================================== */

function updateSummary(program) {

    const programSubjects = subjects.filter(function(subject) {
        return subject.program === program;
    });

    let totalUnits = 0;
    let completedUnits = 0;
    let weightedGrades = 0;
    let gradedUnits = 0;

    programSubjects.forEach(function(subject) {

        const key = program + ":" + subject.code;
        const record = getRecord(key);

        totalUnits += subject.units;

        if (record.completed) {
            completedUnits += subject.units;
        }

        const grade = Number(record.grade);

        if (
            record.grade !== "" &&
            grade >= 1 &&
            grade <= 5
        ) {
            weightedGrades += grade * subject.units;
            gradedUnits += subject.units;
        }

    });

    const average = gradedUnits > 0
        ? (weightedGrades / gradedUnits).toFixed(2)
        : "--";

    const percentage = totalUnits > 0
        ? Math.round((completedUnits / totalUnits) * 100)
        : 0;

    document.getElementById("gpa").textContent = average;

    document.getElementById("progress").textContent =
        percentage + "%";

    document.getElementById("progressFill").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        completedUnits + " of " + totalUnits +
        " sample curriculum units completed.";

}