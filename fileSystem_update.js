const fs=require('fs').promises;
fs.appendFile('Writing_textfile.txt','helloooooo','utf8')
.then(()=>{
    console.log("data appended successfully")
})
.catch((err)=>
{
    console.log('Error appending data:',err);
});