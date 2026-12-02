/* 
                BUFFERS

        A buffer is a chunk of memory that is used to store
        bytes.
        
        

*/


const buffer = Buffer.from([65,66,67]);
console.log(buffer);                    // <buffer 7c 65 7k>
console.log(buffer.toString());        // ABC