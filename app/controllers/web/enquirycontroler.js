// let enquiryinsert = (req,res) => {
//     let {name,email,phone,message} = req.body
//     let enquiry = new enquirymodel({
//        name,
//         email,
//        phone,
//        message

//     })
//     enquiry.save().then( () => {
//       res.send("message saved carefully")
//     }).catch((err) => {
//         res.send("error has occured")

//     }
//     )
// }
// module.exports={enquiryinsert}

// app/controllers/web/enquirycontroller.js
// From controllers/web/enquirycontroller.js
const enquirymodel = require("../../models/enquirymodel");

// Controller function
const enquiryinsert = async (req, res) => {
  try {
    // Defensive check
    if (!req.body) {
      return res.status(400).send("No data received");
    }

    const { name, email, phone, message } = req.body;

    // Create a new enquiry document
    const enquiry = new enquirymodel({
      name,
      email,
      phone,
      message
    });

    // Save to MongoDB
    await enquiry.save();

    console.log("New enquiry saved:", enquiry);
    return res.status(200).send("Message saved successfully");

  } catch (err) {
    console.error("Error saving enquiry:", err);
    return res.status(500).send("Error: " + err.message);
  }
};

let enquirylist = async (req, res) => {
  let enquiry = await enquirymodel.find()
  res.send({ status: 1, enquirylist: enquiry })

}
let enquirydelete = async (req, res) => {
  let enid = req.params.id
  let enquiry = await enquirymodel.deleteOne({ _id: enid })
  res.send({
    status: 1,
    enquiry

  })

}
let enquirysingle = async (req, res) => {
  let enid = req.params.id
  let enquiry = await enquirymodel.findOne({ _id: enid })
  res.send({
    status: 1,
    enquiry
  })

}
let enquiryupdate = async (req, res) => {

  let id = req.params.id; // fixed
  let { name, email, phone, message } = req.body;

  let updobj = { name, email, phone, message };

  let updated = await enquirymodel.updateOne({ _id: id }, updobj);
  res.send({
    status: 1, updated

  })
}




module.exports = { enquiryinsert, enquirylist, enquirydelete, enquirysingle, enquiryupdate };
