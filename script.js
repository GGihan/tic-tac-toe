function gameboard() {
    const rows = 3;
    const columns = 3;
    const board = [];

    for (let i = 0; i < rows; i++) {
        board[i] = [];
        for (let j = 0; j < columns; j++) {
            board[i].push(cell());
        }
    }

    const getBoard = () => board;

    const setMarker = (player, column, row) => {

        const allCells = board.flatMap(row => row);

        const availabableCells = allCells.filter(cell => cell.getMarker() === 0);

        const chosenCell = board[row][column];
        const isCellAvailable = availabableCells.includes(chosenCell);

        if (isCellAvailable) {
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

    return {
        getBoard, 
        setMarker, 
        printBoard,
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


function gameController(
    playerOneName = "Player One",
    playerTwoName = "Player Two"
) {
    const board = gameboard();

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
        board.printBoard();
        console.log(`${getActivePlayer().name}'s turn`);
    };

    const playRound = (column, row) => {
        console.log(`Placing ${getActivePlayer().name}'s marker at column ${column}, row ${row}...`);

        const validMove = board.setMarker(getActivePlayer(), column, row);
        

        if (!validMove) {
            return;
        }

        // Check for win or tie.

        switchPlayerTurn();

        printNewRound();
    };

    return {
        playRound,
        getActivePlayer,
    };
}

const game = gameController();

console.log("Starting a new game!");
game.playRound(0, 0);
game.playRound(1, 1);
game.playRound(0, 1);