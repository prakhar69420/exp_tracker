
const timeArray = [];
const limit = 5;

const rateLimiter = async (req, res, next) =>{

    let currTime = Date.now()

    timeArray.push( {userId: req.body.id, timeStamp : currTime} );
    const tempArray = [];

    timeArray.forEach(element => {
        if(element.userID === req.body.id){
            tempArray.push(element);
        }
    });


    tempArray.forEach(element => {
        if(element.timeStamp < currTime-(300000)){
            tempArray.
        }
    });




    while(true){
        
    }

    if(timeArray > k ) return;



}