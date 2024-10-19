'use client'
import {generate_variants} from "@/core/wordsVariantsGenerator";
import originalWords from "@/assets/words.json"
import {useEffect, useState} from "react";
import {ButtonClassChanger} from "@/components/ButtonClassChanger.jsx";
import {OnlyClientRender} from "@/components/OnlyClientRender.jsx";
import {shuffleArray} from "@/helpers/arrays.js";
import {useRouter} from "next/navigation";
import {SESSION_LEN} from "@/consts/static.js";

export default function Home() {

    const [words, setWords] = useState(originalWords)
    const [word, setWord] = useState(words[0])
    const [index, setIndex] = useState(0)
    // console.log(generate_variants(word.word))

    const {push} = useRouter();

    const [correctCount, setCorrectCount] = useState(0)
    const [incorrectCount, setIncorrectCount] = useState(0)
    const [wordWrongAnswered, setWordWrongAnswered] = useState(false)

    useEffect(() => {
        const newWords = shuffleArray(originalWords);
        setWords(newWords)
    }, []);

    useEffect(() => {
        setWord(words[index % words.length])
    }, [index, words]);


    const onClickCallback = () => {
        if (index >= SESSION_LEN - 1) {

            const finalCorrectScore = (wordWrongAnswered ? correctCount : correctCount + 1)

            push(`/result/${finalCorrectScore}`)
            return true
        }
    }

    return (
        <>
            {/*{JSON.stringify(word)}*/}
            <h2 className="mb-1">Какое ударение?</h2>
            <p className="mb-5">Текущий размер базы слов: <small className="text-primary">{words.length}</small></p>
            {/*<p>Правильно: <x className="text-success">{correctCount}</x> | Неправильно: <x*/}
            {/*    className="text-danger">{incorrectCount}</x></p>*/}
            <h5>Слово <x className="text-primary">{index + 1}</x>/{SESSION_LEN}</h5>
            <p></p>
            <br/>
            <OnlyClientRender>
                <u><h3>{word.word.replace("ё", "е")}</h3></u>
                <br/>
                {generate_variants(word.word, word.correct).map((elem) => {

                    const correct = () => {
                        // alert("Да")


                        const randomIndex = Math.floor(Math.random() * words.length);
                        // setWord(words[randomIndex])

                        if (!wordWrongAnswered) {
                            setCorrectCount(correctCount + 1)
                        }

                        setWordWrongAnswered(false)

                        if (onClickCallback()) return

                        setIndex(index + 1)
                    }
                    const incorrect = (setCurrentClass) => {
                        // alert("Нет")

                        if (!wordWrongAnswered) {
                            setIncorrectCount(incorrectCount + 1)
                            setWordWrongAnswered(true)
                        }

                        setCurrentClass("btn-danger")
                    }

                    const onClick = elem === word.correct ? correct : incorrect

                    // const [currentClass, setCurrentClass] = useState("btn-outline-secondary")

                    return <ButtonClassChanger default_class="btn-outline-secondary" key={elem}
                                               onClick={onClick}>{elem}</ButtonClassChanger>
                })}
            </OnlyClientRender>

            {}
        </>
    );
}
