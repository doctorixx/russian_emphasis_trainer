import {getMatches, vowels_regex} from "@/helpers/regex";
import {capitalizeLetterByIndex, findLettersIndex} from "@/helpers/text";

export const generate_variants = (elem) => {
    const result = []


    const matches = findLettersIndex(elem, "ауоиэыёе")
    matches.forEach((match) => {
        // console.log(match)
        result.push(capitalizeLetterByIndex(elem, match))
    })

    return result
}

