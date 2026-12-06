import { add, subtract, name } from './math.js' //named export
import { multiply as times} from './math.js'; //import and rename
import * as math from "./math.js" //import everything and rename as math
import greeting from './greetings.js';
import { greetings } from './greetings.js';

console.log("Name:", name)
console.log(subtract(10, 5))
console.log(add(10, 5))
console.log(times(2, 2))
console.log(math.add(10, 7))
console.log(math.subtract(10, 7))
console.log(greeting("Amina"))
console.log(greetings())


/*console.log("Hello world from node js")
console.log("Hello Milla!")*/


/*console.log('1, start')
setTimeout(() => console.log('3, Done waiting'), 1000);
console.log('2, still working')*/

// app.js
// const name = process.argv[2] ?? 'friend';
//console.log(`Hello, ${name}!`);
//node app.js Amina -what you type in the terminal//

