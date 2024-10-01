export function getMatches(theString, theRegex){
    return theString.match(theRegex).map(function(el) {
        const index = theString.indexOf(el);
        return [index, index + el.length - 1];
    });
}

export const vowels_regex = /[]/g;