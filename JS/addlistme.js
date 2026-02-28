function addSubject() {
  var subjectInput = document.getElementById("subject");
  var subject = subjectInput.value.trim();

  if (subject === "") {
    alert("Please input your subject!");
    return;
  }
  // ADD duplicate check
  if (isDuplicate(subject)) {
    alert("This subject already exists!");
    subjectInput.focus();
    return;
  }
  var li = document.createElement("li");
  li.className = "list-item";

  var span = document.createElement("span");
  span.textContent = subject;
  span.className = "subject-text";

  // Edit
  var editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.onclick = function () {
    var newSubject = prompt("Edit Subject:", span.textContent);

    if (newSubject === null || newSubject.trim() === "") return;

    newSubject = newSubject.trim();

    // UPDATE duplicate check
    if (isDuplicate(newSubject, span)) {
      alert("This subject already exists!");
      return;
    }

    span.textContent = newSubject;
  };

  // Delete
  var deleteBtn = document.createElement("button");
  deleteBtn.textContent = "DELETE";
  deleteBtn.onclick = function () {
    if (confirm("Are you sure you want to delete this record?")) {
      li.remove();
    }
  };

  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);
  document.getElementById("listsubject").appendChild(li);

  subjectInput.value = "";
}

/* DUPLICATE CHECK FUNCTION */
function isDuplicate(value, currentSpan) {
  var subjects = document.getElementsByClassName("subject-text");

  for (var i = 0; i < subjects.length; i++) {
    if (
      subjects[i] !== currentSpan &&
      subjects[i].textContent.toLowerCase() === value.toLowerCase()
    ) {
      return true;
    }
  }
  return false;
}
