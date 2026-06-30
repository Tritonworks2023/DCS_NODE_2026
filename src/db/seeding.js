const model = require("../model/index");
const seedData = require("../seed/index");

const modelArray = [
  model.countryModel,
  model.currencyModel,
  model.categoryModel,
  model.billCategoriesModel,
  model.alertCategoryModel,
  model.checklistModel,
  model.visitorParkingModel,
];

const seedRecordToDB = async () => {
  for (const mod of modelArray) {
    const count = await mod.find({}).countDocuments();
    if (count <= 0) {
      switch (mod.collection.collectionName) {
        case "master_countries":
          await mod.insertMany(seedData.countrySeedData.countryNameData);
          console.log(`seeding success for "master_countries"`);
          break;
        case "currencies":
          await mod.insertMany(seedData.currenciesSeedData.currenciesData);
          console.log(`seeding success for "currencies"`);
          break;
        case "categories":
          await mod.insertMany(
            seedData.complaintCategoriesSeedData.complaintCetgories
          );
          console.log(`seeding success for "categories"`);
          break;
        case "bill_categories":
          await mod.insertMany(
            seedData.billCategoriesSeedData.billCategoriesData
          );
          console.log(`seeding success for "bill_categories"`);
          break;
        case "alert_categories":
          await mod.insertMany(seedData.alertCategoriesSeedData.alertCategory);
          console.log(`seeding success for "alert_category"`);
          break;
        case "visitor_parkings":
          await mod.insertMany(seedData.visitorParkingSeed.visitor_parking);
          console.log(`seeding success for "visitor_parking"`);
          break;
        case "checklists":
          const checklistSeeds = [
            {
              code: "TOSHIBA-SERV",
              data: seedData.checkListDataSeed.checklistSeedDataToshiba,
              label: "Toshiba",
            },
            {
              code: "EITA-SERV",
              data: seedData.checkListDataSeed.checkListDataEita,
              label: "EITA",
            },
            {
              code: "HPL-ELV-SERV",
              data: seedData.checkListDataSeed.checkListDataHpl,
              label: "HPL",
            },
          ];

          for (const { code, data, label } of checklistSeeds) {
            const count = await mod
              .find({ checklist_code: code })
              .countDocuments();
            if (count > 0) {
              console.log(`Seeding already done for "${label} checklists"`);
              continue;
            }
            await mod.insertMany(data);
            console.log(`Seeding success for "${label} checklist"`);
          }

          break;
      }
    }
  }
};

module.exports = { seedRecordToDB };
