let mongoose = require("mongoose")

let userEnquirySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true

    },
    email: {
        type: String,
        required: true,
        unique: true

    },
    phone: {
        type: String,
        required: true,
        unique: true
    },
    message: {
        type: String,
        required: true
    }
})
let enquirymodel = mongoose.model("enquiry", userEnquirySchema)
module.exports = enquirymodel
// module.exports = mongoose.model("Enquiry", userEnquirySchema);