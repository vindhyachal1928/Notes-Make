const express = require('express');
const path = require('path');
const app = express();
const fs = require('fs');

//ejs for view page
app.set("view engine", "ejs");
// parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', function(req, res){
    fs.readdir(`./files`, function(err, files){
        res.render('index',{files: files});
    })
    
});
app.get('/files/:filename', function(req, res){
    const filename = path.basename(req.params.filename);
    const filepath = path.join(__dirname, 'files', filename);
    fs.readFile(filepath, 'utf-8', function(err, filedata){
        if(err){
            return res.status(404).send('File not found');
        }
        res.render('show', { filename: filename, content: filedata });
    });
});
app.post('/create', function(req, res){
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`,req.body.details,function(err){
        res.redirect("/")
    });
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});