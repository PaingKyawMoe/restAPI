const express = require ('express');
const routes = require ('./routes/api');
const bodyParser=require('body-parser');
const mongoose = require('mongoose');


//set up express app
const app =express();

//connect the mongooese db
mongoose.connect('mongodb://localhost/apigo');
mongoose.Promise=global.Promise;

//frontend side
app.use(express.static('public'));

// this is initialize middleware , it should be first before the routes
app.use(bodyParser.json());

//initialize routes
app.use('/api',routes);


//error handling
app.use(function(err,req,res,next){
    res.status(422).send({err:err.message})
});

//listen for request
app.listen(process.env.PORT || 4000, function(){
    console.log('now the request is listening');
});
