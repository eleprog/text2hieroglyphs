
const inputText = document.getElementById('inputText');
const outputText = document.getElementById('outputText');


inputText.addEventListener('input', function() {
    transformText();
});

function transformText() {
    const inputValue = inputText.value;
    let result = '';

    for (let i = 0; i < inputValue.length; i++) {
        const char = inputValue[i];
        const upperCaseChar = char.toUpperCase();
        
        if (charMap.has(upperCaseChar)) {
            result += charMap.get(upperCaseChar);
        } else {
            result += char;
        }
    }

    outputText.value = result;
}