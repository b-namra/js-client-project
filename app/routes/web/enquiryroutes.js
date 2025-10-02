let express = require('express');
const { enquiryinsert, enquirylist, enquirydelete, enquirysingle, enquiryupdate } = require('../../controllers/web/enquirycontroler');

let enquiryRouter = express.Router()
enquiryRouter.post("/insert", enquiryinsert)
enquiryRouter.get("/view", enquirylist)
enquiryRouter.delete("/delete/:id", enquirydelete)
enquiryRouter.get("/single/:id", enquirysingle)
enquiryRouter.put("/update/:id", enquiryupdate)
module.exports = enquiryRouter;