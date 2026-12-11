const myLibrary = []; 

function Book(title, author, pageNum, readBook){
  this.title = title; 
  this.author = author; 
  this.pageNum = pageNum; 

   if(readBook === "yes"){
    this.readBook = "read book"; 
   } else if(readBook === "no"){
    this.readBook = "not read yet"; 
   } else {
    this.readBook = "unsure"; 
   }
   // don't know if this function is necessary for project
    this.info = function(){
    return `${this.title} by ${this.author}, ${this.pageNum} pages, ${this.readBook}`; 
   };
}

         // for debugging the Book constructor 
const theHobbit = new Book ("Hobbit", "J.R.R Tolkien", 295, "no"); 
myLibrary.push(theHobbit); 

function addBookToLibrary(title, author, pageNum, readBook){
  const addBook = new Book (title, author, pageNum, readBook); 
  myLibrary.push(addBook);

  let uniqueBookId = crypto.randomUUID();  
  console.log(uniqueBookId); 
}
         // for debugging the above function 
console.log(addBookToLibrary("Hobbit 2", "J.R.R Tolkien", 400, "yes")); 
console.log(addBookToLibrary("test 2", "testing", 467, "no")); 

         // debugging array 
console.log(myLibrary); 


