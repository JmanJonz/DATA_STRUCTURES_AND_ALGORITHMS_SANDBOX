const myName: string = "Shralp Gnash";
console.log("------------------------------------DS&A Sandbox!!!!--------------------------------------");
console.log("");
console.log("");

// this function will print the name and the result of calling what ever function you input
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

// change the function that you pass to it to change which function is ran
    functionRunner(maxDepthOfBinaryTree);

console.log(``);
console.log(``);
console.log(``);
console.log(`           - Hey, ${myName}, Just a reminder that you setup this project as a node project using typescript...`);
console.log(``);
console.log(``);
console.log(``);
console.log(``);

