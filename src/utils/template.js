const invoiceTemplate = async (data) => {
  try {
    let additionalRowHTML = "";
    if (Array.isArray(data.items)) {
      data.items.forEach((record, index) => {
        additionalRowHTML += `
                        <tr class="item">
                            <td>${index + 1}.</td>
                            <td >${record.name}</td>
                            <td >${record.description}</td>
                            <td >${record.quantity}</td>
                            <td >${record.price}</td>
                        </tr>
                  `;
      });
    } else {
      console.error("Data is not an array");
      return;
    }
    const templateData = `<!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>${data.template_name}</title>
          <style>
              body {
                  font-family: Arial, sans-serif;
                  margin: 0;
                  padding: 0;
                  background-color: #f4f4f4;
              }
              .invoice-box {
                  max-width: 800px;
                  margin: auto;
                  padding: 20px;
                  border: 1px solid #eee;
                  background-color: #fff;
                  box-shadow: 0 0 10px rgba(0, 0, 0, 0.15);
              }
              .invoice-box table {
                  width: 100%;
                  line-height: 24px;
                  text-align: left;
              }
              .invoice-box table td {
                  padding: 5px;
                  vertical-align: top;
              }
              .invoice-box table tr td:nth-child(2) {
                  text-align: right;
              }
              .invoice-box table tr.top table td {
                  padding-bottom: 20px;
              }
              .invoice-box table tr.information table td {
                  padding-bottom: 40px;
              }
              .invoice-box table tr.heading td {
                  background: #eee;
                  border-bottom: 1px solid #ddd;
                  font-weight: bold;
              }
              .invoice-box table tr.details td {
                  padding-bottom: 20px;
              }
              .invoice-box table tr.item td {
                  border-bottom: 1px solid #eee;
              }
              .invoice-box table tr.item.last td {
                  border-bottom: none;
              }
              .invoice-box table tr.total td:nth-child(2) {
                  border-top: 2px solid #eee;
                  font-weight: bold;
              }
              .invoice-footer {
                  text-align: center;
                  margin-top: 20px;
              }
              .footer-image {
                  max-width: 100px;
                  margin-top: 20px;
              }
          </style>
      </head>
      <body>
          <div class="invoice-box">
              <table cellpadding="0" cellspacing="0">
                  <tr class="top">
                      <td colspan="2">
                          <table>
                              <tr>
                                  <td class="title">
                                      <h2>${data.template_name}</h2>
                                  </td>
                                  <td>
                                      ${data.invoice_log}
                                  </td>
                              </tr>
                          </table>
                      </td>
                  </tr>
                  <tr class="information">
                      <td colspan="2">
                          <table>
                              <tr>
                                  <td>
                                      <strong>Billed To:</strong><br>
                                      ${data.billing_address.name}<br>
                                      ${data.billing_address.line1}<br>
                                      ${data.billing_address.line2}
                                  </td>
                                  <td>
                                      <strong>Bill From:</strong><br>
                                      John Doe<br>
                                      123 Main St<br>
                                      Apt 4B
                                  </td>
                              </tr>
                          </table>
                      </td>
                  </tr>
                  <tr class="heading">
                      <td>
                          Item
                      </td>
                      <td>
                          Price
                      </td>
                  </tr>
                     
                  <tr class="total">
                      <td></td>
                      <td>
                         Total: $00.00
                      </td>
                  </tr>
              </table>
              <div class="invoice-footer">
                  Thank you for your business!<br>
                  <img src="" alt="Footer Image" class="footer-image">
              </div>
          </div>
      </body>
      </html>
      `;
    return templateData;
  } catch (err) {
    console.log(err);
  }
};

module.exports = { invoiceTemplate };
