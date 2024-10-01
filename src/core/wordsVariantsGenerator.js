import {capitalizeLetterByIndex, findLettersIndex} from "@/helpers/text";

export const generate_variants = (elem) => {
    const result = []


    const matches = findLettersIndex(elem, "ауоиэыёе")
    matches.forEach((match) => {
        // console.log(match)

        // Если Ё ударная -> она остается. Если не ударная, то будет е
        let generatedVariant = capitalizeLetterByIndex(elem, match)
            .replace("ё","е");



        result.push(generatedVariant)
    })

    return result
}

