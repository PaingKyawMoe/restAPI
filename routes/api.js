const express = require ('express');
const apiModel = require('../models/db');

const router = express.Router();

//get a list of paing from the db
router.get('/paing', async (req, res, next) => {
    try {
        const lng = parseFloat(req.query.lng);
        const lat = parseFloat(req.query.lat);

        if (!lng || !lat) {
            return res.status(400).json({
                error: "Please provide lng and lat"
            });
        }

        const data = await apiModel.find({
            geometry: {
                $near: {
                    $geometry: {
                        type: "Point",
                        coordinates: [lng, lat]
                    },
                    $maxDistance: 100000 // 100km
                }
            }
        });

        res.json(data);

    } catch (err) {
        next(err);
    }
});


//creat a new paing to the db
router.post('/paing',function(req , res , next){
    // console.log(req.body);
    apiModel.create(req.body).then(function(apimodel){
 res.send(apimodel);
    }).catch(next);
    
});

//update paing in the db
router.put('/paing/:id',function(req , res , next){
   apiModel.findByIdAndUpdate({_id:req.params.id},req.body).then(function(){
    apiModel.findOne({_id:req.params.id}).then(function(apimodel){
        res.send(apimodel);
    });
    });
});

//delete a list of paing from the db
router.delete('/paing/:id',function(req , res , next){
    apiModel.findByIdAndDelete({_id:req.params.id}).then(function(apimodel){
        res.send(apimodel);
    });
});


module.exports = router;