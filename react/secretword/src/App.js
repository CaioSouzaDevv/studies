import "./App.css";

import { useCallback, useEffect, useState } from "react";

import { wordsList } from "./data/words";

import StartScreen from "./components/StartScreen";
import Game from "./components/Game";
import GameOver from "./components/GameOver";

function App() {
	const stages = [
		{ id: 0, name: "start" },
		{ id: 1, name: "game" },
		{ id: 2, name: "end" },
	];

	const [gameStage, setGameStage] = useState(stages[0].name);

	const [word, setWord] = useState("");

	const startGame = () => {
		setGameStage(stages[1].name);
		const categories = Object.keys(wordsList);

		const randomCategoryIndex = Math.floor(Math.random() * categories.length);

		const randomCategory = categories[randomCategoryIndex];

		const words = wordsList[randomCategory];

		const randomWordIndex = Math.floor(Math.random() * words.length);

		setWord(words[randomWordIndex]);
	};
	const finishGame = () => {
		setGameStage(stages[2].name);

	};
	const endGaming = () => {
		setGameStage(stages[0].name);
	};

	return (
		<>
			{gameStage == "start" && <StartScreen startGame={startGame} />}
			{gameStage == "game" && <Game finishGame={finishGame} word={word} />}
			{gameStage == "end" && <GameOver endGaming={endGaming} />}
		</>
	);

	// return <GameOver />
}
export default App;
