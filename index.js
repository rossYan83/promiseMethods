function delayPromise(value , delay) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(value);
        }, delay);
    });
}

const arrPromise = [
    delayPromise('First', 3000),
    delayPromise('Second', 2000),
    delayPromise('Third', 1000)
];

Promise.all(arrPromise)
    .then((results) => {
        console.log(results); // ['First', 'Second', 'Third']
    })
    .catch((error) => {
        console.error('Error:', error);
    }); 

function randomDelay(value){
    const delay = Math.floor(Math.random() * 5000) + 1000;
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(value);
        }, delay);
    });
}

const arrPromise2 = [
    randomDelay('Alpha'),
    randomDelay('Beta'),
    randomDelay('Gamma'),
    randomDelay('Delta'),
    randomDelay('Epsilon')
];

Promise.race(arrPromise2
    ).then((firstResult) => {
        console.log('First resolved promise:', firstResult);
    }
)