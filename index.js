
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

    this.info = function(){
    return `${this.title} by ${this.author}, ${this.pageNum} pages, ${this.readBook}`; 
   };
}

const theHobbit = new Book ("Hobbit", "J.R.R Tolkien", 295, "no"); 
console.log(theHobbit.info()); 
