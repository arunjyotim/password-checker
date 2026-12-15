const passwordInput = document.getElementById('password-input');
const toggleBtn = document.getElementById('toggle-visibility');
const meterFill = document.getElementById('meter-fill');
const strengthLabel = document.getElementById('strength-label');  
const entropyLabel = document.getElementById('entropy-label');
const critLength = document.getElementById('crit-length');
const critUpper = document.getElementById('crit-upper');
const critLower = document.getElementById('crit-lower');
const critNumber = document.getElementById('crit-number');
const critSymbol = document.getElementById('crit-symbol');
const lengthSlider = document.getElementById('length-slider');  
const lengthVal = document.getElementById('length-val');
const genUpper = document.getElementById('gen-upper');
const genLower = document.getElementById('gen-lower');
const genNumber = document.getElementById('gen-number');
const genSymbol = document.getElementById('gen-symbol');
const generateBtn = document.getElementById('generate-btn');
const upperChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';  
const lowerChars = 'abcdefghijklmnopqrstuvwxyz';
const numberChars = '0123456789';
const symbolChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
toggleBtn.addEventListener('click', () => {
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    toggleBtn.textContent = 'Hide';  
  } else {
    passwordInput.type = 'password';
    toggleBtn.textContent = 'Show';
  }
});
passwordInput.addEventListener('input', updateAnalysis);
lengthSlider.addEventListener('input', () => {  
  lengthVal.textContent = lengthSlider.value;
});
generateBtn.addEventListener('click', () => {
  let chars = '';
  if (genUpper.checked) chars += upperChars;
  if (genLower.checked) chars += lowerChars;
  if (genNumber.checked) chars += numberChars;  
  if (genSymbol.checked) chars += symbolChars;
  if (!chars) return;
  let pwd = '';
  const array = new Uint32Array(lengthSlider.value);
  crypto.getRandomValues(array);
  for (let i = 0; i < lengthSlider.value; i++) {
    pwd += chars[array[i] % chars.length];  
  }
  passwordInput.value = pwd;
  updateAnalysis();
});
function updateAnalysis() {
  const val = passwordInput.value;
  if (!val) {  
    meterFill.style.width = '0%';
    meterFill.style.backgroundColor = 'var(--line)';
    strengthLabel.textContent = 'Strength: Empty';
    entropyLabel.textContent = '0 bits';
    setCrit(critLength, false);
    setCrit(critUpper, false);
    setCrit(critLower, false);  
    setCrit(critNumber, false);
    setCrit(critSymbol, false);
    return;
  }
  const hasLength = val.length >= 12;
  const hasUpper = /[A-Z]/.test(val);
  const hasLower = /[a-z]/.test(val);  
  const hasNumber = /[0-9]/.test(val);
  const hasSymbol = /[^A-Za-z0-9]/.test(val);
  setCrit(critLength, hasLength);
  setCrit(critUpper, hasUpper);
  setCrit(critLower, hasLower);
  setCrit(critNumber, hasNumber);
  setCrit(critSymbol, hasSymbol);  
  let poolSize = 0;
  if (hasLower) poolSize += 26;
  if (hasUpper) poolSize += 26;
  if (hasNumber) poolSize += 10;
  if (hasSymbol) poolSize += 32;
  const entropy = poolSize > 0 ? Math.round(val.length * Math.log2(poolSize)) : 0;
  entropyLabel.textContent = entropy + ' bits';  
  let score = 0;
  if (hasLength) score++;
  if (val.length >= 16) score++;
  if (hasUpper && hasLower) score++;
  if (hasNumber) score++;
  if (hasSymbol) score++;
  const pct = Math.min(100, (score / 5) * 100);  
  meterFill.style.width = pct + '%';
  if (score <= 1) {
    meterFill.style.backgroundColor = '#b84a39';
    strengthLabel.textContent = 'Strength: Weak';
  } else if (score <= 3) {
    meterFill.style.backgroundColor = '#d29034';
    strengthLabel.textContent = 'Strength: Fair';  
  } else if (score === 4) {
    meterFill.style.backgroundColor = '#629e4d';
    strengthLabel.textContent = 'Strength: Good';
  } else {
    meterFill.style.backgroundColor = 'var(--accent)';
    strengthLabel.textContent = 'Strength: Strong';
  }  
}
function setCrit(el, met) {
  if (met) {
    el.classList.add('met');
    el.textContent = el.textContent.replace('✓ ', '') + '';
  } else {
    el.classList.remove('met');  
  }
}


