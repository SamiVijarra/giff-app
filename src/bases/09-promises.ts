const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve(100);
    reject('Mi amigo se perdio')
  }, 2000);
});

myPromise.then(
  (myMoney) => {
    console.log(`Tengo mi dinerno ${myMoney}`);
  }
).catch(reason => {
  console.warn(reason);
}).finally(() => {
  console.log()
})