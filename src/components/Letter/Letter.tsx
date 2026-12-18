import type { LetterState } from '../../utils/types';
import styles from './Letter.module.css';

type Props = {
	letter?: string;
	letterState?: LetterState;
	isActiveLetter?: boolean;
};
export default function Letter({ letter, letterState, isActiveLetter }: Props) {
	// multiple states for letter:
	// 1. EMPTY (no letter)
	// 2. FILLED (letter is present)
	// -- border appears darker when FILLED
	// 3. CORRECT (letter is correct and in the right position)
	// -- green
	// 4. PRESENT (letter is correct but in the wrong position)
	// -- light green yellow
	// 5. ABSENT (letter is not in the word)
	// -- mid green gray

	console.log({ letter, letterState });

	return (
		<p
			className={`${styles.Letter} ${letter ? styles.filled : ''} ${letterState === 'CORRECT' ? styles.correct : ''} ${letterState === 'INCORRECT' ? styles.incorrect : ''}`}
		>
			{isActiveLetter ? (
				<span className={styles.active}>{letter}</span>
			) : (
				<input />
			)}
		</p>
	);
}
