/* 
                BUFFERS

        A buffer is a chunk of memory that is used to store
        bytes. Every stream uses buffers to store data as it 
        travels from one origin to another.
        
        

*/


const buffer = Buffer.from([65,66,67]);
console.log(buffer);                    // <buffer 7c 65 7k>
console.log(buffer.toString());        // ABC


const buffer = Buffer.from("ABC");
console.log(buffer[0]);                  //65
console.log(buffer[1]);                  //66
console.log(buffer[2]);                  //67