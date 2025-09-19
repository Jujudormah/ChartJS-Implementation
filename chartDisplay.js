//Were going the route of declaring 3 variable to have our Arrays.
//Dummy data, if it works for these, should work for everything.
//Labels Array
const arrayDatasetLabels = ['dataset1','dataset2','dataset3'];
//Dataset Labels = Label for EACH ELEMENT in the sub array in arrayDatasets.
const arrayDataLabels = ['Cat 1','Cat 2','Cat 3','Cat 4','Cat 5'];
//dataSet Array = each Element represents one dataset.
const arrayDatasets = [[5,15,25,35,45],[10,20,30,40,50],[60,70,80,90,100]];
//dataType Array = array of each type of chart. 
const arrayChartTypes = ['bar','line','pie'];
//Options Array = Array of objects containing each options for their chart.
const arrayOptions = 
[
    {
        scales: 
            {
                y: 
                {
                    beginAtZero: true
                }
            }
    },
    {
        scales: 
            {
                y: 
                {
                    beginAtZero: true
                }
            }
    },
    {
        scales: 
            {
                y: 
                {
                    beginAtZero: true
                }
            }
    }
];
let sizeOfDatasets = arrayDatasets.length;

//Basic iterator based on dataset length. We store length by reference for optimization.
for (let i = 0; i < sizeOfDatasets; i++) {
    // Div/Canvas Creation
    let newDiv = document.createElement('div');
    let newCanvas = document.createElement('canvas');
    newDiv.id = "div" + i;
    newCanvas.id = 'chart' + i;
    newDiv.style.width = '25%';
    newDiv.style.height = '25%';

    //I am appending a child node to newDiv and child contains my Canvas Element Object.
    newDiv.appendChild(newCanvas);
    //Displaying on HTML
    document.body.appendChild(newDiv);
    //Chart Settings (variable)
    const data = {
        labels: arrayDataLabels,
        datasets: [{
            label: arrayDatasetLabels[i],
            data: arrayDatasets[i],
        }]
    };

    //Data is inserted for Data property
    const chartConfigs = {
        type: arrayChartTypes[i],
        data: data,
        options: arrayOptions[i]
    };

    //Chart Creator
    let chartTarget = document.getElementById(`chart${i}`);
    new Chart(chartTarget, chartConfigs);
};