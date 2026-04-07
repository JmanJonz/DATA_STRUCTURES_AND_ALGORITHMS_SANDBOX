const myName: string = "Shralp Gnash";
console.log("------------------------------------DS&A Sandbox!!!!--------------------------------------");
console.log("");
console.log("");

const functionRunner = (funkshun : () => string) : void => {
    console.log(`Running The ${funkshun.name} Function`)
    console.log("---------------------------------------");
    console.log("|");
    console.log("|");
    console.log(`|               ${funkshun()}`);
    console.log("|");
    console.log("|");
    console.log("---------------------------------------");
}

const maxDepthOfBinaryTree = () : string => {
    return "5";
}

functionRunner(maxDepthOfBinaryTree);

console.log(``);
console.log(``);
console.log(``);
console.log(`           - Hey, ${myName}, Just a reminder that you setup this project as a node project using typescript...`);
console.log(``);
console.log(``);
console.log(``);
console.log(``);

