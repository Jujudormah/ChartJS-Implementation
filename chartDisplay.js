//Introduction to new technology and demo demonstration of how to implement it.
const arrayDatasetLabels = ["dataset1", "dataset2", "dataset3"];
const arrayDataLabels = ["Cat 1", "Cat 2", "Cat 3", "Cat 4", "Cat 5"];
const arrayDatasets = [
  [5, 15, 25, 35, 45],
  [10, 20, 30, 40, 50],
  [60, 70, 80, 90, 100],
];
const arrayChartTypes = ["bar", "line", "pie"];
const arrayOptions = [
  {
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  },
  {
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  },
  {
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  },
];
let sizeOfDatasets = arrayDatasets.length;

//Basic iterator based on dataset length. We store length by reference for optimization.
for (let i = 0; i < sizeOfDatasets; i++) {
  let newDiv = document.createElement("div");
  let newCanvas = document.createElement("canvas");
  newDiv.id = "div" + i;
  newCanvas.id = "chart" + i;
  newDiv.style.width = "25%";
  newDiv.style.height = "25%";

  newDiv.appendChild(newCanvas);
  document.body.appendChild(newDiv);
  const data = {
    labels: arrayDataLabels,
    datasets: [
      {
        label: arrayDatasetLabels[i],
        data: arrayDatasets[i],
      },
    ],
  };

  const chartConfigs = {
    type: arrayChartTypes[i],
    data: data,
    options: arrayOptions[i],
  };

  let chartTarget = document.getElementById(`chart${i}`);
  new Chart(chartTarget, chartConfigs);
}
