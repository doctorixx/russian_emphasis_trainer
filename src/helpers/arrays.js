/* Randomize array in-place using Durstenfeld shuffle algorithm */
export function shuffleArray(originalArray) {
    let array = [...originalArray]

    for (let i = array.length - 1; i >= 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        let temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }

    return array
}