const sr = ScrollReveal({
  distance: '65px',
  duration: 2600,
  delay: 450,
  reset: true
});

sr.reveal('.hero-text', { delay: 200, origin: 'top' });
sr.reveal('.hero-img', { delay: 450, origin: 'top' });
sr.reveal('.scroll-down', { delay: 500, origin: 'right' });
sr.reveal('.container', { delay: 500, origin: 'top' });

let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header .navlist a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');
        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                document.querySelector('header .navlist a[href*=' + id + ']').classList.add('active');
            });
        }
    });
};

//Count-Total:
const inputField = document.getElementById('userInputs');
const outputField = document.getElementById('userOutputs');
const inquiriesField = document.getElementById('userInquiries');
const filesField = document.getElementById('files');
const interfacesField = document.getElementById('interfaces');
const calculateButton = document.getElementById('calculate-button');
const ctform = document.getElementById('ctform');
var counttotal = 0.00;

//Total weighting factor and Function Point:
const resultText = document.querySelector('.result-text');
const resultDetails = document.getElementById('result-details');
const weightingbutton = document.getElementById('Total-Weighting');
const FPDetails = document.getElementById('FP-details'); 
const TWPDetails = document.getElementById('TW-details');
var weighting = 0.00;
var functionPoint = 0.00;

//Line of code:
const LOCDetails = document.getElementById('LOC-details'); 
const calculateLOC = document.getElementById('CalculateLOC');
var LOCTotal = 0.00;

//Effort and Duration:
const EffDetails = document.getElementById('Eff-details');
const DuDetails = document.getElementById('Du-details');
const calculateED = document.getElementById('CalculateED');
var effort = 0.00;
var duration = 0.00;

const clearButton = document.getElementById('clear-button');
clearButton.addEventListener('click', () => {
  //Clear step one:
  inputField.value = '';
  outputField.value = '';
  inquiriesField.value = '';
  filesField.value = '';
  interfacesField.value = '';
  resultDetails.textContent = '0.00'; // Clear result details
  counttotal = 0.00;
  
  const inputControl1 = inputField.parentElement;
  const errorDisplay1 = inputControl1.querySelector('.error');
  errorDisplay1.innerText = '';
  inputControl1.classList.remove('success');
  inputControl1.classList.remove('error');

  const inputControl2 = outputField.parentElement;
  const errorDisplay2 = inputControl2.querySelector('.error');
  errorDisplay2.innerText = '';
  inputControl2.classList.remove('success');
  inputControl2.classList.remove('error');

  const inputControl3 = inquiriesField.parentElement;
  const errorDisplay3 = inputControl3.querySelector('.error');
  errorDisplay3.innerText = '';
  inputControl3.classList.remove('success');
  inputControl3.classList.remove('error');

  const inputControl4 = filesField.parentElement;
  const errorDisplay4 = inputControl4.querySelector('.error');
  errorDisplay4.innerText = '';
  inputControl4.classList.remove('success');
  inputControl4.classList.remove('error');

  const inputControl5 = interfacesField.parentElement;
  const errorDisplay5 = inputControl5.querySelector('.error');
  errorDisplay5.innerText = '';
  inputControl5.classList.remove('success');
  inputControl5.classList.remove('error');
  clearRadio('factor');

  //Clear step two:
  TWPDetails.textContent = '0.00';
  FPDetails.textContent = '0.00';
  weighting = 0.00;
  functionPoint = 0.00;
  clearRadio('Q1Field');
  clearRadio('Q2Field');
  clearRadio('Q3Field');
  clearRadio('Q4Field');
  clearRadio('Q5Field');
  clearRadio('Q6Field');
  clearRadio('Q7Field');
  clearRadio('Q8Field');
  clearRadio('Q9Field');
  clearRadio('Q10Field');
  clearRadio('Q11Field');
  clearRadio('Q12Field');
  clearRadio('Q13Field');
  clearRadio('Q14Field');
  const errorDisplay6 = document.getElementById('cwferror');
  errorDisplay6.style.display = 'none';


  //Clear step three:
  LOCDetails.textContent = '0.00';
  LOCTotal = 0.00;
  clearRadio('Languagefactor');
  const errorDisplay7 = document.getElementById('LOCerror');
  errorDisplay7.style.display = 'none';

  //Clear step four:
  EffDetails.textContent = '0.00';
  DuDetails.textContent = '0.00';
  effort = 0.00;
  duration = 0.00;
  clearRadio('EDfactor');
  const errorDisplay8 = document.getElementById('EDerror');
  errorDisplay8.style.display = 'none';
});

function clearRadio(name){
  const radioButtons = document.getElementsByName(name);
  radioButtons.forEach(radio => radio.checked = false);
    
  if (radioButtons.length > 0) {
    radioButtons[0].checked = true;
  }
};
calculateButton.addEventListener('click', () => {

  resultDetails.textContent = '0.00';
  counttotal = 0.00;

  validateinputField();
  validateoutputField();
  validateinquiriesField();
  validatefilesField();
  validateinterfacesField();

  if(validateinputField() && validateoutputField() && validateinquiriesField() && validatefilesField() && validateinterfacesField()){
    counttotalfunc();
  }
});

weightingbutton.addEventListener('click', () => {

  TWPDetails.textContent = '0.00';
  FPDetails.textContent = '0.00';
  weighting = 0.00;
  functionPoint = 0.00;

  if(counttotal === 0.00){
    setCWFerror('Please complete step one');
  } else if (WeightingTotal() === 0.00){
    setCWFerror('Please fill out the form');
  } else if (counttotal != 0.00){
    weightingfunc();
    setCWFSuccess();
  }

});

calculateLOC.addEventListener('click', () => {

  LOCDetails.textContent = '0.00';
  LOCTotal = 0.00;

  if(counttotal === 0.00){
    setLOCerror('Please complete step one');
  } else if (WeightingTotal() === 0.00){
    setLOCerror('Please fill out the form in step two');
  } else{
    LOCfunc();
    setLOCSuccess();
  }
});

calculateED.addEventListener('click', () => {

  EffDetails.textContent = '0.00';
  DuDetails.textContent = '0.00';
  effort = 0.00;
  duration = 0.00;
  
  if(counttotal === 0.00){
    setEDerror('Please complete step one');
  } else if (WeightingTotal() === 0.00){
    setEDerror('Please fill out the form in step two');
  } else{
    EDfunc()
    setEDSuccess();
  }
});

function setError(element, message){
  const inputControl = element.parentElement;
  const errorDisplay = inputControl.querySelector('.error');

  errorDisplay.innerText = message;
  inputControl.classList.add('error');
}

function setCWFerror(message){
  const errorDisplay = document.getElementById('cwferror');

  errorDisplay.innerText = message;
  errorDisplay.style.display = 'block';
}

function setLOCerror(message){
  const errorDisplay = document.getElementById('LOCerror');

  errorDisplay.innerText = message;
  errorDisplay.style.display = 'block';
}

function setEDerror(message){
  const errorDisplay = document.getElementById('EDerror');

  errorDisplay.innerText = message;
  errorDisplay.style.display = 'block';
}

function setSuccess(element){
  const inputControl = element.parentElement;
  const errorDisplay = inputControl.querySelector('.error');

  errorDisplay.innerText = '';
  inputControl.classList.add('success');
  inputControl.classList.remove('error');
};

function setCWFSuccess(){
  const errorDisplay = document.getElementById('cwferror');

  errorDisplay.style.display = 'none';
};

function setLOCSuccess(){
  const errorDisplay = document.getElementById('LOCerror');

  errorDisplay.style.display = 'none';
};

function setEDSuccess(){
  const errorDisplay = document.getElementById('EDerror');

  errorDisplay.style.display = 'none';
};

function validateinputField() {
  const inputValue = inputField.value.trim(); // Trim any leading or trailing whitespace

  // Check if the input is empty
  if (inputValue === '') {
    setError(inputField, 'This field is required');
  } 
  // Check if the input is not a number
  else if (isNaN(inputValue)) {
    setError(inputField, 'Please enter a valid number');
  } 
  // Check if the input is not an integer
  else if (!Number.isInteger(Number(inputValue))) {
    setError(inputField, 'Please enter an integer number');
  } 
  // Check if the input is a negative number
  else if (Number(inputValue) < 0) {
    setError(inputField, 'Please enter a positive number');
  } 
  // If all checks pass, consider it a success
  else {
    setSuccess(inputField);
    return true;
  }

  return false;
}

function validateoutputField(){
  const outputValue = outputField.value.trim(); // Trim any leading or trailing whitespace

  // Check if the input is empty
  if (outputValue === '') {
    setError(outputField, 'This field is required');
  } 
  // Check if the input is not a number
  else if (isNaN(outputValue)) {
    setError(outputField, 'Please enter a valid number');
  } 
  // Check if the input is not an integer
  else if (!Number.isInteger(Number(outputValue))) {
    setError(outputField, 'Please enter an integer number');
  } 
  // Check if the input is a negative number
  else if (Number(outputValue) < 0) {
    setError(outputField, 'Please enter a positive number');
  } 
  // If all checks pass, consider it a success
  else {
    setSuccess(outputField);
    return true;
  }

  return false;
}

function validateinquiriesField(){
  const inquiriesValue = inquiriesField.value.trim(); // Trim any leading or trailing whitespace

  // Check if the input is empty
  if (inquiriesValue === '') {
    setError(inquiriesField, 'This field is required');
  } 
  // Check if the input is not a number
  else if (isNaN(inquiriesValue)) {
    setError(inquiriesField, 'Please enter a valid number');
  } 
  // Check if the input is not an integer
  else if (!Number.isInteger(Number(inquiriesValue))) {
    setError(inquiriesField, 'Please enter an integer number');
  } 
  // Check if the input is a negative number
  else if (Number(inquiriesValue) < 0) {
    setError(inquiriesField, 'Please enter a positive number');
  } 
  // If all checks pass, consider it a success
  else {
    setSuccess(inquiriesField);
    return true;
  }

  return false;
}

function validatefilesField(){
  const filesValue = filesField.value.trim(); // Trim any leading or trailing whitespace

  // Check if the input is empty
  if (filesValue === '') {
    setError(filesField, 'This field is required');
  } 
  // Check if the input is not a number
  else if (isNaN(filesValue)) {
    setError(filesField, 'Please enter a valid number');
  } 
  // Check if the input is not an integer
  else if (!Number.isInteger(Number(filesValue))) {
    setError(filesField, 'Please enter an integer number');
  } 
  // Check if the input is a negative number
  else if (Number(filesValue) < 0) {
    setError(filesField, 'Please enter a positive number');
  } 
  // If all checks pass, consider it a success
  else {
    setSuccess(filesField);
    return true;
  }

  return false;
}

function validateinterfacesField(){
  const interfacesValue = interfacesField.value.trim(); // Trim any leading or trailing whitespace

  // Check if the input is empty
  if (interfacesValue === '') {
    setError(interfacesField, 'This field is required');
  } 
  // Check if the input is not a number
  else if (isNaN(interfacesValue)) {
    setError(interfacesField, 'Please enter a valid number');
  } 
  // Check if the input is not an integer
  else if (!Number.isInteger(Number(interfacesValue))) {
    setError(interfacesField, 'Please enter an integer number');
  } 
  // Check if the input is a negative number
  else if (Number(interfacesValue) < 0) {
    setError(interfacesField, 'Please enter a positive number');
  } 
  // If all checks pass, consider it a success
  else {
    setSuccess(interfacesField);
    return true;
  }

  return false;
}

function counttotalfunc() {

  const input = inputField.value.trim();
  const output = outputField.value.trim();
  const inquiries = inquiriesField.value.trim();
  const files = filesField.value.trim();
  const interfaces = interfacesField.value.trim();
  // Get selected factor
  const factor = document.querySelector('input[name="factor"]:checked').value;

  // Calculate total based on selected factor
  let total = 0;

  if (factor === 'simple') {
      total = (input * 3) + (output * 4) + (inquiries * 3) + (files * 7) + (interfaces * 5);
  } else if (factor === 'average') {
      total = (input * 4) + (output * 5) + (inquiries * 4) + (files * 10) + (interfaces * 7);
  } else if (factor === 'complex') {
      total = (input * 6) + (output * 7) + (inquiries * 6) + (files * 15) + (interfaces * 10);
  }

  // Update result
  resultDetails.textContent = total.toFixed(2); // Set text content of result-details
  counttotal = total.toFixed(2);
};

// this will activate the arrow and show the answer
const cwfs = document.querySelectorAll(".cwf");
cwfs.forEach( (cwf) => {
  cwf.addEventListener("click", () => {
      cwf.classList.toggle( "active" );
      
  });
});

//  This finction is used to round numbers.  It will take two parameters: value and precision.
//  It will round that value to that precision.
function roundOff(value, precision) {
  value = "" + value //convert value to string
  precision = parseInt(precision);

  var whole = "" + Math.round(value * Math.pow(10, precision));
  var decPoint = whole.length - precision;


  if (decPoint != 0) {
    result = whole.substring(0, decPoint);
    result += ".";
    result += whole.substring(decPoint, whole.length);
  } else {
    result = whole;
  }
  return result;
}

function weightingfunc(){

    var Total = 0.00

    Total = WeightingTotal();
  
    //  store total on the total field.
    TWPDetails.textContent = roundOff(Total, 2);
    FPDetails.textContent = showFP();
    weighting = roundOff(Total, 2);
    functionPoint = showFP();

};

//  This function will get the selected radio button value.
function getValue(radioGroup) {
  for (var i = 0; i < radioGroup.length; i++) {
    if (radioGroup[i].checked) {
      return Number(radioGroup[i].value);
    }
  }
  return 0;
}

function WeightingTotal(){
  var Total = 0.00;
  Total = getValue(document.calculateForm.Q1Field) + getValue(document.calculateForm.Q2Field) +
  getValue(document.calculateForm.Q3Field) + getValue(document.calculateForm.Q4Field) +
  getValue(document.calculateForm.Q5Field) + getValue(document.calculateForm.Q6Field) +
  getValue(document.calculateForm.Q7Field) + getValue(document.calculateForm.Q8Field) +
  getValue(document.calculateForm.Q9Field) + getValue(document.calculateForm.Q10Field) +
  getValue(document.calculateForm.Q11Field) + getValue(document.calculateForm.Q12Field) +
  getValue(document.calculateForm.Q13Field) + getValue(document.calculateForm.Q14Field);
  return Total;
}

// This function will calculate the function points based on the teh results form teh previous two tables
function showFP() {
  var totalfp = 0.00
  totalfp = counttotal * (0.65 + 0.01 * WeightingTotal());
  return roundOff(totalfp, 2);
}

function LOCfunc(){
  // Get selected Language
  const loc = document.querySelector('input[name="Languagefactor"]:checked').value;

  LOCDetails.textContent = (showFP() * loc).toFixed(2);
  LOCTotal = (showFP() * loc).toFixed(2);
};

function EDfunc(){
  var E = 0.00;
  var D = 0.00;
  const factor = document.querySelector('input[name="EDfactor"]:checked').value;

  if (factor === 'Organic') {
    E = 2.4 * Math.pow(( LOCTotal / 1000), 1.05);
    D = 2.5 * Math.pow(E, 0.38);
  } else if (factor === 'Semi-detached') {
    E = 3.0 * Math.pow(( LOCTotal / 1000), 1.12);
    D = 2.5 * Math.pow(E, 0.35);
  } else if (factor === 'Embedded') {
    E = 3.6 * Math.pow(( LOCTotal / 1000), 1.20);
    D = 2.5 * Math.pow(E, 0.32);
  }
  EffDetails.textContent = roundOff(E, 2);
  DuDetails.textContent = roundOff(D, 2);

  effort = roundOff(E, 2);
  duration = roundOff(D, 2);
};