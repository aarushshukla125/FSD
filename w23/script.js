function gradeFromMarks(marks) {
    if (marks >= 90) {
        return "A";
    } else if (marks >= 75 && marks < 90) {
        return "B";
    } else if (marks >= 50 && marks < 75) {
        return "C";
    } else{
        return "F";
    }
}
function gradeFromMarks(marks) {
    if (marks >= 90) {
        return "A";
    }
    if (marks >= 75) {
        return "B";
    }
    if (marks >= 50) {
        return "C";
    }
    if (marks < 50) {
        return "F";
    }
}
//  we can use if if as we are uing while and function will break when return statement is runs


function countVowels(word){
    let i = 0
    let cnt = 0
    while (i <= word.length-1){
        if(
            word[i] == "a" ||
            word[i] == "e" ||
            word[i] == "i" ||
            word[i] == "o" ||
            word[i] == "u"
        )
        {
            cnt ++
        }
        i ++
    }
    return cnt;
}
let cnt = countVowels(prompt("Enter the word"));
alert(cnt)
