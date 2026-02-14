let car = {
    year: 2009,
    color: "black",
    brand: "Mercedes",
    type: "SUV"
};

function carAge(car){
    if (car.year < 2010){
        return "This is a very old "+ car.brand +" "+ car.type;
    }
    else if (car.year >= 2010 && car.year <= 2018){
        return "This is a moderately old "+ car.brand +" "+ car.type;
    }
    else {
        return "This is a modern "+ car.brand +" "+ car.type;
    }
}

console.log(carAge(car));