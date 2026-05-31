
const form = document.getElementById('gradeForm');
const studentNameInput = document.getElementById('studentName');
const studentMarkInput = document.getElementById('studentMark');
const resultDiv = document.getElementById('result');
const studentList = document.getElementById('studentList');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const name = studentNameInput.value.trim();
    const markString = studentMarkInput.value;
    
    if (name === '') {
        resultDiv.textContent = 'Error: Please enter a student name.';
        resultDiv.className = 'result error';
        return;
    }
    
    if (markString === '') {
        resultDiv.textContent = 'Error: Please enter a mark.';
        resultDiv.className = 'result error';
        return;
    }
    
    const mark = parseInt(markString);
    
    if (isNaN(mark) || mark < 0 || mark > 100) {
        resultDiv.textContent = 'Error: Mark must be a number between 0 and 100.';
        resultDiv.className = 'result error';
        return;
    }
    
    let grade;
    let status;
    
    if (mark >= 80 && mark <= 100) {
        grade = 'PASS (Distinction)';
        status = 'pass';
    } else if (mark >= 65 && mark <= 79) {
        grade = 'PASS (Merit)';
        status = 'pass';
    } else if (mark >= 50 && mark <= 64) {
        grade = 'PASS (Pass)';
        status = 'pass';
    } else {
        grade = 'FAIL (Fail)';
        status = 'fail';
    }
    
    resultDiv.textContent = `${name}: ${mark}% - ${grade}`;
    resultDiv.className = `result ${status}`;
    
    const listItem = document.createElement('li');
    listItem.innerHTML = `
        <span>${name}: ${mark}%</span>
        <span class="grade-${status}">${grade}</span>
    `;
    studentList.appendChild(listItem);
    
    studentNameInput.value = '';
    studentMarkInput.value = '';
    
    studentNameInput.focus();
});
