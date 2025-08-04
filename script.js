document.addEventListener('DOMContentLoaded', function() {

    // --- EFECTO RIPPLE EN BOTONES ---
    const buttons = document.querySelectorAll('.btn-custom');
    buttons.forEach(button => {
        button.addEventListener('click', function (e) {
            // Necesitamos las coordenadas relativas al botón
            const rect = e.target.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // --- LÓGICA EJERCICIO 1: NÚMEROS PRIMOS ---
    const runPrimeBtn = document.getElementById('runPrime');
    if (runPrimeBtn) {
        runPrimeBtn.addEventListener('click', () => {
            const start = parseInt(document.getElementById('primeStart').value, 10);
            const end = parseInt(document.getElementById('primeEnd').value, 10);
            const resultDiv = document.getElementById('primeResult');

            if (isNaN(start) || isNaN(end) || start < 0 || end < 0) {
                resultDiv.textContent = 'Por favor, introduce números válidos y positivos.';
                return;
            }
            if (start > end) {
                resultDiv.textContent = 'El número "Desde" debe ser menor o igual que "Hasta".';
                return;
            }

            const isPrime = num => {
                if (num <= 1) return false;
                if (num <= 3) return true;
                if (num % 2 === 0 || num % 3 === 0) return false;
                for (let i = 5; i * i <= num; i = i + 6) {
                    if (num % i === 0 || num % (i + 2) === 0) return false;
                }
                return true;
            };

            const primes = [];
            for (let i = start; i <= end; i++) {
                if (isPrime(i)) {
                    primes.push(i);
                }
            }
            
            resultDiv.textContent = primes.length > 0 ? primes.join(', ') : 'No se encontraron números primos en ese rango.';
        });
    }
    
    // --- LÓGICA EJERCICIO 2: SERIE FIBONACCI ---
    const runFiboBtn = document.getElementById('runFibo');
    if (runFiboBtn) {
        runFiboBtn.addEventListener('click', () => {
            const limit = parseInt(document.getElementById('fiboLimit').value, 10);
            const resultDiv = document.getElementById('fiboResult');

            if (isNaN(limit) || limit <= 0 || limit > 1000) { // Límite para evitar sobrecarga
                resultDiv.textContent = 'Introduce un número válido entre 1 y 1000.';
                return;
            }
            if (limit === 1) {
                resultDiv.textContent = '0';
                return;
            }

            let sequence = [0, 1];
            for (let i = 2; i < limit; i++) {
                sequence.push(sequence[i - 1] + sequence[i - 2]);
            }
            resultDiv.textContent = sequence.join(', ');
        });
    }

    // --- LÓGICA EJERCICIO 3: CÁLCULO DE IMC ---
    const runImcBtn = document.getElementById('runImc');
    if(runImcBtn) {
        runImcBtn.addEventListener('click', () => {
            const weightLb = parseFloat(document.getElementById('imcWeight').value);
            const heightM = parseFloat(document.getElementById('imcHeight').value);
            const resultDiv = document.getElementById('imcResult');

            if(isNaN(weightLb) || isNaN(heightM) || weightLb <= 0 || heightM <= 0) {
                resultDiv.textContent = 'Por favor, introduce valores válidos para peso y altura.';
                return;
            }

            const weightKg = weightLb * 0.453592;
            const imc = weightKg / (heightM * heightM);
            const imcRounded = imc.toFixed(2);
            
            let classification = '';
            if (imc < 18.5) classification = 'Bajo peso';
            else if (imc < 24.9) classification = 'Peso normal';
            else if (imc < 29.9) classification = 'Sobrepeso';
            else classification = 'Obesidad';
            
            resultDiv.textContent = `Tu IMC es ${imcRounded}. Clasificación: ${classification}.`;
        });
    }
    
    // --- LÓGICA EJERCICIO 4: PALÍNDROMO ---
    const runPalindromeBtn = document.getElementById('runPalindrome');
    if(runPalindromeBtn) {
        runPalindromeBtn.addEventListener('click', () => {
            const text = document.getElementById('palindromeText').value;
            const resultDiv = document.getElementById('palindromeResult');

            if (!text || text.trim() === '') {
                resultDiv.textContent = 'Por favor, introduce un texto.';
                return;
            }
            
            const cleanedText = text.toLowerCase().replace(/[^a-z0-9]/g, '');
            if(cleanedText.length === 0) {
                resultDiv.textContent = 'El texto no contiene letras o números para verificar.';
                return;
            }
            const reversedText = cleanedText.split('').reverse().join('');

            if (cleanedText === reversedText) {
                resultDiv.textContent = `¡Sí! "${text}" es un palíndromo.`;
            } else {
                resultDiv.textContent = `No, "${text}" no es un palíndromo.`;
            }
        });
    }
});