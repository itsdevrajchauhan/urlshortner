const shortId=require("shortid");
const url=require('../models/url');
const shortid = require("shortid");


async function handlegenerateNewShortURL(req,res)
{
const body=req.body;
if(!body.url)return res.status(400).json({error : "URL Is Required " })
    const shortId=shortid(8);
await url.create({
    shortId:shortId,
    redirrectURL:body.url,
    visitHistory:[],

});


return res.json({id:shortId});

}
async function handleGetAnalytics(req,res) {
    const shortId=re.param.shortId;
    const result=await url.findOne({shortId});
    return res.json({
        totalClicks:result.visitHistory.length,
        analytics:result.visitHistory,

    });
    
}



module.exports={
    handlegenerateNewShortURL,
    handleGetAnalytics,
}