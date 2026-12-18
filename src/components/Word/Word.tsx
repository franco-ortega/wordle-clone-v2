'use client';

import { useState } from 'react';
import Letter from '../Letter/Letter';
import styles from './Word.module.css';

type Props = {
	word: string[];
	answer: string;
	activeWord: boolean;
};

export default function Word({ word, answer, activeWord }: Props) {
	const [isActiveLetter, setIsActiveLetter] = useState<boolean>(false);
	// multiple states for word:
	// 1. current word (letters are being typed)
	// ... 1a. filled (letters are present - not submitted yet)
	// ... 1b. filled and submitted (letters are present - submitted)
	// 2 other words (letters are not being typed)
	// ... 2a. word hasn't been reached yet (letters are empty)
	// ... 2b. previous word (has been submitted - letters are filled and submitted)

	// needs to check if current word is active word (letters are being typed) or if it is a previous word (letters have been submitted) or if it is a future word (letters are empty) - a counter could keep track of the current word index and compare it to the index of the word being rendered

	// UPDATE: instead of passing the correct letter, I will pass the state of the letter being submitted in comparison to the options: submitted, current, correct or not, etc - perhaps this will be handled by a function that will take in the letter and assess its state

	// UPDATE 2: need to add STATE for letter that is correct but in wrong position, such as MISPLACED

	const assessLetter = (
		letter: string,
		index: number,
		activeWord: boolean,
	): 'EMPTY' | 'FILLED' | 'CORRECT' | 'INCORRECT' | 'ERROR' => {
		if (letter === '') {
			return 'EMPTY';
		} else if (activeWord && letter !== '' && letter !== answer[index]) {
			return 'FILLED';
		} else if (letter === answer[index]) {
			return 'CORRECT';
		} else if (!activeWord && letter !== answer[index]) {
			return 'INCORRECT';
		} else {
			return 'ERROR';
		}
	};

	return (
		<div className={styles.Word}>
			{word.map((letter, index) => (
				<Letter
					key={index}
					letter={letter}
					letterState={assessLetter(letter, index, activeWord)}
					isActiveLetter={activeWord}
				/>
			))}
		</div>
	);
}
