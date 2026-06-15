import { Observable, Subscriber } from "rxjs";

const myFirst = new Observable(subways => {
    console.log(subways);
    subways.next("A")
    subways.next("B")
    subways.next("C")
    subways.complete("balue");
    subways.error("Error aagyo ab to!!")
    subways.next("D")
})

myFirst.subscribe({
    next: value => console.log(value),

    error: err => {
        console.log(err);
    },

    complete: (balue) => {
        console.log('Finished');
        console.log(balue);
    }
})

const subscription = myFirst.subscribe({
  next: value => console.log(value)
});

console.log(subscription);