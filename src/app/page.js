'use client'
import {generate_variants} from "@/core/wordsVariantsGenerator";
import words from "@/assets/words.json"
import {useState} from "react";
import {ButtonClassChanger} from "@/components/ButtonClassChanger.jsx";

export default function Home() {


    const [word, setWord] = useState(words[0])
    // console.log(generate_variants(word.word))

    const [correctCount, setCorrectCount] = useState(0)
    const [incorrectCount, setIncorrectCount] = useState(0)

    return (
        <>
            {/*{JSON.stringify(word)}*/}
            <h2 className="mb-1">Какое ударение?</h2>
            <p className="mb-5">Текущий размер базы слов: <small className="text-primary">{words.length}</small></p>
            <p>Правильно: <x className="text-success">{correctCount}</x> | Неправильно: <x
                className="text-danger">{incorrectCount}</x></p>
            <p></p>
            <br/>
            <u><h3>{word.word.replace("ё","е")}</h3></u>
            <br/>
            {generate_variants(word.word, word.correct).map((elem) => {

                const correct = () => {
                    // alert("Да")


                    const randomIndex = Math.floor(Math.random() * words.length);
                    setWord(words[randomIndex])
                    setCorrectCount(correctCount + 1)


                }
                const incorrect = (setCurrentClass) => {
                    // alert("Нет")
                    setIncorrectCount(incorrectCount + 1)
                    setCurrentClass("btn-danger")
                }

                const onClick = elem === word.correct ? correct : incorrect

                // const [currentClass, setCurrentClass] = useState("btn-outline-secondary")

                return <ButtonClassChanger default_class="btn-outline-secondary" key={elem}
                                           onClick={onClick}>{elem}</ButtonClassChanger>
            })}
            {}
        </>
    );
}
