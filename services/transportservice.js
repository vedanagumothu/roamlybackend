const getTransportComparison = (
  origin,
  destination
) => {

  return [
    {
      mode: "Flight",
      cost: 8500,
      time: "2h",
      comfort: 5
    },
    {
      mode: "Train",
      cost: 1500,
      time: "12h",
      comfort: 4
    },
    {
      mode: "Bus",
      cost: 2500,
      time: "14h",
      comfort: 3
    },
    {
      mode: "Car",
      cost: 6000,
      time: "10h",
      comfort: 4
    }
  ];
};

module.exports = getTransportComparison;