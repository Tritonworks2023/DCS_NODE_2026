const shiftmeeting = require("../../model/dcs/shiftmeeting.model");

const createShiftMeeting = async function (userInput) {
  console.log(userInput, ">>>>>>userInput");
  const data = await shiftmeeting.create({
    Empolyee_id: userInput.Empolyee_id,
    Name: userInput.Name,
    image: userInput.image,
    site_id: userInput.site_id,
    site_name: userInput.site_name,
    lat: userInput.lat,
    lon: userInput.lon,
    date: userInput.date,
    submittedBy: userInput.submittedBy,
    description: userInput.description || "",
  });
  return data;
};
module.exports = { createShiftMeeting };
