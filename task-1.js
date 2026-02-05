const heights2 = [167, 190, 120, 165, 137];
function lowestNumber (heights2){
    let low = heights2[0];
    for (const heigh of heights2){
        if(heigh<low){
            low=heigh;
        }
    }
    return low;
}
const number=lowestNumber(heights2);
console.log("The lowest number is:",number);





const heights2 = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];

function theSmallestName (heights2){
    let low=heights2[0];
    for(const small of heights2){
        if (small.length<low.length){
            low=small;
        }
    }
    return low;
}

const result=theSmallestName(heights2);
console.log("The smallest number is:",result);




function calculateElectronicsBudget (num1, num2, num3){
    const laptop = 35000 ;
    const tablet = 15000 ;
    const mobile = 20000 ;

    totalPriceOfLaptop=laptop*num1;
    totalPriceOfTablet=tablet*num2;
    totalPriceOfMobile=mobile*num3;

    totalDevicePrice=totalPriceOfLaptop+totalPriceOfTablet+totalPriceOfMobile;
    return totalDevicePrice;
}

const lastPrice=calculateElectronicsBudget(1,2,3);
console.log("Total money required:",lastPrice);





const phones = [
        { model: "PhoneA", brand: "Iphone", price: 95000 },
        { model: "PhoneB", brand: "Samsung", price: 40000 },
        { model: "PhoneC", brand: "Oppo", price: 26000 },
        { model: "PhoneD", brand: "Nokia", price: 35000 },
        { model: "PhoneE", brand: "Iphone", price: 105000 },
        { model: "PhoneF", brand: "HTC", price: 48000 },
    ];
function findAveragePhonePrice (phones){
    let total=0;
    let count=0;
    for (const phone of phones){
        
         total=total+(phone.price);
         count++;
    }
    const average=total/count;
    return average;
}

const lastPrice=findAveragePhonePrice(phones);
console.log("average price of phone:",lastPrice);




 const employees = [
            { name: "shahin", experience: 5, starting: 20000, increment: 5000 },
            { name: "shihab", experience: 3, starting: 15000, increment: 7000 },
            { name: "shikot", experience: 9, starting: 30000, increment: 1000 },
            { name: "shohel", experience: 0, starting: 29000, increment: 4000 },
        ];


function totalSalary (employees){
    let total=0;
    for (const emp of employees){
        total=total+(emp.starting+(emp.experience*emp.increment));
    }

    return total;
}

const total=totalSalary(employees);
console.log("The total salary has to be provided by the company in a month:",total);

