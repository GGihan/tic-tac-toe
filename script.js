function gameboard() {
    const rows = 3;
    const columns = 3;
    let board = [];

    const initializeBoard = () => {
        board = [];
        for (let i = 0; i < rows; i++) {
            board[i] = [];
            for (let j = 0; j < columns; j++) {
                board[i].push(cell());
            }
        }
    };
    initializeBoard();

    const getBoard = () => board;

    const resetBoard = () => {
        initializeBoard();
    };

    const setMarker = (player, column, row) => {

        const chosenCell = board[row][column];

        if (chosenCell.getMarker() === 0) {
            chosenCell.changeMarker(player.marker);
            console.log(`Marker for ${player.name} set successfully!`);
            return true;
        } else {
            console.log("This cell is not available!");
            return false;
        }
    }

    const printBoard = () => {
        const boardWithCellValues = board.map((row) => 
            row.map((cell) => cell.getMarker())
        );
        console.log(boardWithCellValues);
    };

    const checkWinner = (player) => {
        for (let i = 0; i < rows; i++) {
            if (board[i].every(cell => cell.getMarker() === player.marker)) {
                return true;
            }
        }

        for (let i = 0; i < columns; i++) {
            if (board.every(row => row[i].getMarker() === player.marker)) {
                return true;
            }
        }

        if (board[0][0].getMarker() === player.marker && board[1][1].getMarker() === player.marker && board[2][2].getMarker() === player.marker) {
            return true;
        }

        if (board[0][2].getMarker() === player.marker && board[1][1].getMarker() === player.marker && board[2][0].getMarker() === player.marker) {
            return true;
        }
        return false;
    };

    const isBoardFull = () => {
        return board.flatMap(row => row).every(cell => cell.getMarker() !== 0)
    }

    return {
        getBoard, 
        setMarker, 
        printBoard,
        checkWinner,
        isBoardFull,
        resetBoard,
    };
};


function cell() {
    let marker = 0;

    const changeMarker = (playerMarker) => {
        marker = playerMarker;
    };

    const getMarker = () => marker;

    return {
        changeMarker,
        getMarker
    };
}

const game = (() => {
    function gameController(
        playerOneName = "Player One",
        playerTwoName = "Player Two"
    ) {
        const board = gameboard();
        let isGameOver = false;

        const players = [
            {
                name: playerOneName,
                marker: "X"
            },
            {
                name: playerTwoName,
                marker: "O"
            }
        ];

        let activePlayer = players[0];

        const switchPlayerTurn = () => {
            activePlayer = activePlayer === players[0] ? players[1] : players[0];
        };
        
        const getActivePlayer = () => activePlayer;

        const printNewRound = () => {
            displayController.renderBoard(board.getBoard());
            displayController.setStatusMessage(`${getActivePlayer().name}'s turn`);
        };

        const playRound = (column, row) => {

            if (isGameOver) {
                displayController.setStatusMessage("The game is already over! Please start a new game.");
                return;
            }

            const validMove = board.setMarker(getActivePlayer(), column, row);
            

            if (!validMove) {
                displayController.setStatusMessage("This cell is not available!");
                return;
            }

            displayController.renderBoard(board.getBoard());

            if (board.checkWinner(getActivePlayer())) {
                displayController.setStatusMessage(`${getActivePlayer().name} wins!`);
                isGameOver = true;
                return;
            }

            if (board.isBoardFull()) {
                displayController.setStatusMessage("It's a tie!");
                isGameOver = true;
                return;
            }

            switchPlayerTurn();

            printNewRound();
        };

        const resetGame = () => {
            board.resetBoard();
            isGameOver = false;
            activePlayer = players[0];
            printNewRound();
        };

        return {
            playRound,
            getActivePlayer,
            getBoard: board.getBoard,
            resetGame,
        };
    }
    return {gameController};
})();


const displayController = (() => {
    const elements = {
        gameboardContainer: document.getElementById('gameboard-container'),
        messageElement: document.getElementById('message'),
        restartButton: document.getElementById('restart-button'),
    };

    const renderBoard = (board) => {
        elements.gameboardContainer.innerHTML = "";

        board.forEach((row, rowIndex) => {
            row.forEach((cell, columnIndex) => {
                const cellElement = document.createElement('div');
                cellElement.classList.add('cell');
                cellElement.dataset.row = rowIndex;
                cellElement.dataset.column = columnIndex;
                const marker = cell.getMarker();
                cellElement.textContent = cell.getMarker() !== 0 ? cell.getMarker() : '';

                if (marker === 'X') {
                    cellElement.classList.add('marker-x');
                } else if (marker === 'O') {
                    cellElement.classList.add('marker-o');
                }

                elements.gameboardContainer.appendChild(cellElement);
            });
        });
    };

    const setStatusMessage = (message) => {
        elements.messageElement.textContent = message;
    };

    const addBoardClickListeners = (game) => {
        elements.gameboardContainer.addEventListener('click', (event) => {
            const {target} = event;
            if (target.classList.contains('cell')) {
                const row = parseInt(target.dataset.row);
                const column = parseInt(target.dataset.column);
                game.playRound(column, row);
            }
        });
    };

    const addRestartButtonListener = (game) => {
        elements.restartButton.addEventListener('click', game.resetGame);
    };

    return {
        renderBoard,
        setStatusMessage,
        addBoardClickListeners,
        addRestartButtonListener,
    };

})();

// Initial State
const ticTacToeGame = game.gameController();

displayController.renderBoard(ticTacToeGame.getBoard());
displayController.setStatusMessage(`${ticTacToeGame.getActivePlayer().name}'s turn!`);

displayController.addBoardClickListeners(ticTacToeGame);
displayController.addRestartButtonListener(ticTacToeGame);