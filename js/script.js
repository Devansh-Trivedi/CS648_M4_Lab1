// GET ADD EMPLOYEE FORM AND EMPLOYEE TABLE FROM THE DOM
const form = document.getElementById('addForm');
const employeeTable = document.getElementById('employees');

// SET A COUNT VARIABLE TO DISPLAY NEXT TO EMPLOYEES HEADER
let empCount = 0;
const empCountOutput = document.getElementById('empCount');
empCountOutput.textContent = empCount;

// ADD EMPLOYEE
form.addEventListener('submit', (e) => {
  // PREVENT FORM SUBMISSION
  e.preventDefault();

  // GET THE VALUES FROM THE TEXT BOXES
  const id = document.getElementById('id').value.trim();
  const name = document.getElementById('name').value.trim();
  const extension = document.getElementById('extension').value.trim();
  const email = document.getElementById('email').value.trim();
  const department = document.getElementById('department').value;

  // INSERT A NEW ROW AT THE END OF THE EMPLOYEES TABLE
  const row = employeeTable.insertRow();

  // INSERT A CELL FOR EACH ITEM WITHIN THE NEW ROW
  const cellID = row.insertCell(0);
  const cellName = row.insertCell(1);
  const cellExt = row.insertCell(2);
  const cellEmail = row.insertCell(3);
  const cellDept = row.insertCell(4);
  const cellDelete = row.insertCell(5);

  // APPEND THE TEXT VALUES AS TEXT NODES WITHIN THE CELLS
  cellID.appendChild(document.createTextNode(id));
  cellName.appendChild(document.createTextNode(name));
  cellExt.appendChild(document.createTextNode(extension));
  cellEmail.appendChild(document.createTextNode(email));
  cellDept.appendChild(document.createTextNode(department));

  // CREATE THE DELETE BUTTON
  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'btn btn-danger btn-sm';
  deleteBtn.appendChild(document.createTextNode('X'));
  cellDelete.appendChild(deleteBtn);

  deleteBtn.addEventListener('click', (event) => {
    const confirmDelete = confirm(
      'Are you sure you want to delete this employee?',
    );
    if (!confirmDelete) return;

    // Use deleteRow() with the rowIndex of the <tr>
    employeeTable.deleteRow(row.rowIndex);

    // DECREMENT EMP COUNT
    empCount--;
    empCountOutput.textContent = empCount;
  });
  // RESET THE FORM
  form.reset();
  // SET FOCUS BACK TO THE ID TEXT BOX
  document.getElementById('id').focus();

  // INCREMENENT THE NUMBER OF EMPLOYEES IN THE TABLE
  empCount++;
  empCountOutput.textContent = empCount;
});

// DELETE EMPLOYEE
