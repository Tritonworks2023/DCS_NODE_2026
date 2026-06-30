const clientSiteModel = require("../../model/clientSite.model");

const newclientsite = async (req, res, next) => {
  try {
    const userInput = req.body;
    console.log("userInput", userInput);

    const createdSite = await clientSiteModel.create({
      client_id: userInput.client_id,
      community_id: userInput.community_id,
      title: userInput.title,
      description: userInput.description,
      address: userInput.fullAddress,
      lat1: userInput.result.points[0]?.lat,
      lon1: userInput.result.points[0]?.lng,
      lat2: userInput.result.points[1]?.lat,
      lon2: userInput.result.points[1]?.lng,
      lat3: userInput.result.points[2]?.lat,
      lon3: userInput.result.points[2]?.lng,
      lat4: userInput.result.points[3]?.lat,
      lon4: userInput.result.points[3]?.lng,
      lat5: userInput.result.points[4]?.lat,
      lon5: userInput.result.points[4]?.lng,
      contactperson1: userInput.contactperson1,
      contactnumber1: userInput.contactnumber1,
      contactemail1: userInput.contactemail1,
      contactperson2: userInput.contactperson2,
      contactnumber2: userInput.contactnumber2,
      contactemail2: userInput.contactemail2,
      contactperson3: userInput.contactperson3,
      contactnumber3: userInput.contactnumber3,
      contactemail3: userInput.contactemail3,
      status: userInput.status,
      company_name: userInput.company_name,
      sitelogin: userInput.sitelogin,
      sitepassword: userInput.sitepassword,
      billing_address: userInput.billing_address,
      result: userInput.result,
      city: userInput.city,
      street: userInput.street,
      state: userInput.state,
      country: userInput.country,
      area: userInput.area,
      googleMapLocation: userInput.googleMapLocation,
      postalCode: userInput.postalCode,
    });

    return res.json({
      Status: "Success",
      Message: "Client site created Successfully",
      Data: createdSite,
      Code: 200,
    });
  } catch (err) {
    req.log.error({ error: err }, "Error while creating new client site");
    return res.json(utils.errors["500"]);
  }
};

module.exports = { newclientsite };
