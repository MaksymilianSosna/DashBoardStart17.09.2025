const circleChartOne = {
    chartOneOne: "#6b6bd6 20%",
    chartOneTwo: "#e74f4f 0 55%",
    chartOneThree: "#fc921f 0 90%",
    chartOneFour: "#149ece 0"
};

const rootone = document.documentElement;
for(const [kluczone, wartoscone] of Object.entries(circleChartOne)){
    rootone.style.setProperty(`--${kluczone}`, wartoscone)
};

const circleChartTwo = {
    chartTwoOne: "#6b6bd6 40%",
    chartTwoTwo: "#e74f4f 0 65%",
    chartTwoThree: "#fc921f 0 80%",
    chartTwoFour: "#149ece 0"
};

const roottwo = document.documentElement;
for(const [klucztwo, wartosctwo] of Object.entries(circleChartTwo)){
    roottwo.style.setProperty(`--${klucztwo}`, wartosctwo)
};

const circleChartThree = {
    chartThreeOne: "#6b6bd6 60%",
    chartThreeTwo: "#e74f4f 0 70%",
    chartThreeThree: "#fc921f 0 95%",
    chartThreeFour: "#149ece 0"
};

const rootthree = document.documentElement;
for(const [kluczthree, wartoscthree] of Object.entries(circleChartThree)){
    rootthree.style.setProperty(`--${kluczthree}`, wartoscthree)
};


const ChartsLinearOne = [
    {ChartsLinearOneOne: "196"},
    {ChartsLinearOneOne: "84"},
    {ChartsLinearOneOne: "224"},
    {ChartsLinearOneOne: "127"},
    {ChartsLinearOneOne: "146"},
    {ChartsLinearOneOne: "64"},
    {ChartsLinearOneOne: "95"},
    {ChartsLinearOneOne: "275"},
    {ChartsLinearOneOne: "125"},
    {ChartsLinearOneOne: "175"},
    {ChartsLinearOneOne: "35"},
    {ChartsLinearOneOne: "300"}
];

const containerone = document.getElementById("ChartContainerOne");

ChartsLinearOne.forEach(ChartsLinearOne => {
    containerone.innerHTML += `
    <div class="bar" style="height: ${ChartsLinearOne.ChartsLinearOneOne}px;"
    <span>${ChartsLinearOne.ChartsLinearOneOne}<span>
    </div>
    `;
});

const ChartsLinearTwo = [
    {ChartsLinearTwoOne: "125"},
    {ChartsLinearTwoOne: "67"},
    {ChartsLinearTwoOne: "179"},
    {ChartsLinearTwoOne: "98"},
    {ChartsLinearTwoOne: "113"},
    {ChartsLinearTwoOne: "37"},
    {ChartsLinearTwoOne: "102"},
    {ChartsLinearTwoOne: "173"},
    {ChartsLinearTwoOne: "101"},
    {ChartsLinearTwoOne: "74"},
    {ChartsLinearTwoOne: "15"},
    {ChartsLinearTwoOne: "288"}
];

const containertwo = document.getElementById("ChartContainerTwo");

ChartsLinearTwo.forEach(ChartsLinearTwo => {
     containertwo.innerHTML += `
    <div class="bar" style="height: ${ChartsLinearTwo.ChartsLinearTwoOne}px;"
    <span>${ChartsLinearTwo.ChartsLinearTwoOne}<span>
    </div>
    `;
});
