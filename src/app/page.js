'use client'
import Image from "next/image";
import styles from "./page.module.css";
import {generate_variants} from "@/core/wordsVariantsGenerator";
import words from "@/assets/words.json"
import {useState} from "react";

export default function Home() {


    const [word, setWord] = useState(words[0])
    console.log(generate_variants(word.word))

    const [correctCount, setCorrectCount] = useState(0)
    const [incorrectCount, setIncorrectCount] = useState(0)

    return (
        <>
            {/*{JSON.stringify(word)}*/}
            <p>Кооректно: {correctCount}</p>
            <p>Неправильно: {incorrectCount}</p>
            <br/>
            <h3>{word.word}</h3>
            <br/>
            {generate_variants(word.word).map((elem) => {

                const correct = () => {
                    // alert("Да")



                    const randomIndex = Math.floor(Math.random() * words.length);
                    setWord(words[randomIndex])
                    setCorrectCount(correctCount + 1)


                }
                const incorrect = () => {
                    // alert("Нет")
                    setIncorrectCount(incorrectCount + 1)
                }

                const onClick = elem === word.correct ? correct : incorrect


                return <button key={elem} onClick={onClick}>{elem}</button>
            })}
            {}
        </>
    );
}
