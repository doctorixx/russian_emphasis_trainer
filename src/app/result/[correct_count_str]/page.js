import {SESSION_LEN} from "@/consts/static.js";
import {WORDS_DICT_LENGTH} from "@/consts/dynamic.js";

import Link from "next/link";

export default function Home({params: {correct_count_str}}) {

    const correct_count = Number.parseInt(correct_count_str)
    const incorrect_count = SESSION_LEN - correct_count

    return (
        <>
            {/*{JSON.stringify(word)}*/}
            <h2 className="mb-1">Какое ударение?</h2>
            <p className="mb-5">Текущий размер базы слов: <small className="text-primary">{WORDS_DICT_LENGTH}</small></p>

            <h2>Результаты</h2>

            <h4>Правильно: <x className="text-success">{correct_count}</x> | Неправильно: <x
                className="text-danger">{incorrect_count}</x></h4>
            <p></p>
            <br/>

            <Link href="/" className="btn btn-primary">Попробовать еще раз</Link>
            {}
        </>
    );
}
