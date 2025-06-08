import {capitalizeLetterByIndex, findLettersIndex} from "@/helpers/text";

export const generate_variants = (elem) => {
    const result = []


    const matches = findLettersIndex(elem, "ауоиэыёеяю")
    matches.forEach((match) => {

        // Если Ё ударная -> она остается. Если не ударная, то будет е
        let generatedVariant = capitalizeLetterByIndex(elem, match)
            .replace("ё","е");



        result.push(generatedVariant)
    })

    return result
}

