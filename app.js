        const boxes = document.querySelectorAll('.box');
        const resetBtn = document.getElementById('reset-btn');
        const newBtn = document.getElementById('new-btn');
        const msgContainer = document.querySelector('.msg-container');
        const msg = document.getElementById('msg');

        let turnO = true;
        let count = 0;

        const winPatterns = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];

        const resetGame = () => {
            turnO = true;
            count = 0;
            enableBoxes();
            msgContainer.classList.add('hide');
        };

        boxes.forEach((box) => {
            box.addEventListener('click', () => {
                if (turnO) {
                    box.innerText = 'O';
                    box.classList.add('o');
                    turnO = false;
                } else {
                    box.innerText = 'X';
                    box.classList.add('x');
                    turnO = true;
                }
                box.disabled = true;
                count++;

                let isWinner = checkWinner();

                if (count === 9 && !isWinner) {
                    gameDraw();
                }
            });
        });

        const gameDraw = () => {
            msg.innerText = "It's a Draw! ⚔️";
            msgContainer.classList.remove('hide');
            disableBoxes();
        };

        const disableBoxes = () => {
            boxes.forEach((box) => {
                box.disabled = true;
            });
        };

        const enableBoxes = () => {
            boxes.forEach((box) => {
                box.disabled = false;
                box.innerText = '';
                box.classList.remove('x', 'o', 'winner-animation');
            });
        };

        const showWinner = (winner, pattern) => {
            msg.innerText = `🍃 ${winner} Wins! 🍃\nCongratulations`;
            msgContainer.classList.remove('hide');
            
            pattern.forEach(index => {
                boxes[index].classList.add('winner-animation');
            });
            
            disableBoxes();
        };

        const checkWinner = () => {
            for (let pattern of winPatterns) {
                let pos1Val = boxes[pattern[0]].innerText;
                let pos2Val = boxes[pattern[1]].innerText;
                let pos3Val = boxes[pattern[2]].innerText;

                if (pos1Val !== '' && pos2Val !== '' && pos3Val !== '') {
                    if (pos1Val === pos2Val && pos2Val === pos3Val) {
                        showWinner(pos1Val, pattern);
                        return true;
                    }
                }
            }
            return false;
        };

        newBtn.addEventListener('click', resetGame);
        resetBtn.addEventListener('click', resetGame);