const express = require("express");
const app = express();

const users = [{
    name: "john",
    kidney: [{
        healthy: {
            right: false,
            left: true
        }
    }]
}];

app.get("/", function (req, res) {
    const johnKidney = users[0].kidney[0].healthy;
    const numOfKidney = users[0].kidney.length;
    const entries = Object.entries(johnKidney);
    let healthyKidey = entries.filter(([key, value]) => value == true);;

    const NumOfunHealthyKidney = entries.length - healthyKidey.length;
    const numOfhealthyKidney = healthyKidey.length;
    console.log(johnKidney);
    console.log( "healthy kidney is " + healthyKidey);
    console.log("unHealthy kidney = " + NumOfunHealthyKidney);
    console.log("num of healthy kidney = " + healthyKidey.length);

    res.json({
        johnKidney,
        healthyKidey,
        NumOfunHealthyKidney,
        numOfhealthyKidney
    })
    
})
app.listen(3000);