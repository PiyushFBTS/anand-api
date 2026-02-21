const express = require('express');
const axios = require('axios');

const app = express();
const PORT = 8000;

app.get('/sales-data', async (req, res) => {
  try {
    const { fromDate, toDate } = req.query;

    const url =
      `http://47.247.168.146:7048/BC180/ODataV4/Company('Anand Sweets GST_TEST')/SalesData`;


    const response = await axios.get(url, {
      headers: {
        Authorization: 'Basic VFJVRUc6VHJ1ZUAkQWRtaW5AMjU='
      },
      timeout: 30000
    });
    const filtered = response.data.value.filter(row => {
      return row.OrderDate >= fromDate && row.OrderDate <= toDate;
    });

    console.log("filtered",filtered.length)
    res.json(filtered);

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch sales data',
      error: error.response?.data || error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});