const ratelimit =require("express-rate-limit");
const limiter = ratelimit({
    windowsMs : 1*60*1000, //millisecond
    limit: 5,
    message:{
        success:false,
        message:"to many request try again"
    },
    standardHeaders :"draft-8",
    legacyHeaders:false
})

module.exports =limiter;