export function capitalizeLetterByIndex(word, index) {
    if (index < 0 || index >= word.length) {
        return "Индекс выходит за пределы строки";
    }

    // Разделяем строку на три части: до буквы, сама буква и после буквы
    return word.slice(0, index) + word.charAt(index).toUpperCase() + word.slice(index + 1);
}


export function findLettersIndex( text="", letters=""){
    const result = []
    text.split('').forEach((char, index) => {
        // console.log(char)
        // console.log(arr.includes(char))
        if (letters.includes(char)) result.push(index)
    })

    return result
}