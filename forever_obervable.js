import { Observable } from "rxjs";

const observable = new Observable(subscriber => {

  let count = 0;

  let intv = setInterval(() => {
    subscriber.next(count++);
    console.log("x")
  }, 1000);

  return () => {
    console.log('Observable Cleaned Up');
    clearInterval(intv);
  };

});


let subs = observable.subscribe({
    next : value => console.log(value)
})

setTimeout(() => {
  subs.unsubscribe();
}, 5000);