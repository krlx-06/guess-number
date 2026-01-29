let secretNumber;
let maxRange;
let attempts = 0;
let guesses = [];

window.onload = function() {
    showHistory();
};

function startGame(range) {
    maxRange = range;
    secretNumber = Math.floor(Math.random() * range) + 1;
    attempts = 0;
    guesses = [];
    
    document.getElementById('difficulty').style.display = 'none';
    document.getElementById('game').style.display = 'block';
    document.getElementById('range').textContent = 'Hádej číslo od 1 do ' + range;
    document.getElementById('message').textContent = '';
    document.getElementById('attempts').textContent = '';
    document.getElementById('input').value = '';
    document.getElementById('restart').style.display = 'none';
    document.getElementById('form').style.display = 'block';
}

document.getElementById('form').onsubmit = function(e) {
    e.preventDefault();
    
    let input = document.getElementById('input');
    let guess = parseInt(input.value);

    if (!guess || guess < 1 || guess > maxRange) {
        input.classList.add('error');
        document.getElementById('message').textContent = 'Zadej platné číslo!';
        setTimeout(() => input.classList.remove('error'), 500);
        return;
    }
    
    attempts++;
    guesses.push(guess);

    if (guess === secretNumber) {
        document.getElementById('message').textContent = 'Gratuluji! Uhodl jsi!';
        document.getElementById('message').style.color = 'green';
        document.getElementById('attempts').textContent = 'Pokusů: ' + attempts;
        document.getElementById('restart').style.display = 'inline-block';
        document.getElementById('form').style.display = 'none';
        saveGame();
    } else if (guess < secretNumber) {
        document.getElementById('message').textContent = 'Moc nízko!';
        document.getElementById('message').style.color = 'blue';
        document.getElementById('attempts').textContent = 'Pokusů: ' + attempts;
    } else {
        document.getElementById('message').textContent = 'Moc vysoko!';
        document.getElementById('message').style.color = 'orange';
        document.getElementById('attempts').textContent = 'Pokusů: ' + attempts;
    }
    
    input.value = '';
};

function resetGame() {
    document.getElementById('difficulty').style.display = 'block';
    document.getElementById('game').style.display = 'none';
}

function saveGame() {
    let game = {
        date: new Date().toLocaleString('cs-CZ'),
        number: secretNumber,
        attempts: attempts,
        guesses: guesses.join(', '),
        range: maxRange
    };
    
    let history = JSON.parse(localStorage.getItem('history') || '[]');
    history.unshift(game);
    localStorage.setItem('history', JSON.stringify(history));
    showHistory();
}

function showHistory() {
    let history = JSON.parse(localStorage.getItem('history') || '[]');
    let list = document.getElementById('list');
    
    if (history.length === 0) {
        list.innerHTML = '<p>Zatím žádné hry</p>';
        return;
    }
    
    list.innerHTML = '';
    for (let i = 0; i < history.length; i++) {
        let game = history[i];
        list.innerHTML += `
            <div class="history-item">
                <p><strong>Hra ${i + 1}</strong> - ${game.date}</p>
                <p>Číslo: ${game.number} | Rozsah: 1-${game.range} | Pokusů: ${game.attempts}</p>
                <p>Tipy: ${game.guesses}</p>
            </div>
        `;
    }
}