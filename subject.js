import { Subject } from "rxjs";


const subject = new Subject();

subject.subscribe({
  next: value => console.log('A:', value)
});

subject.subscribe({
  next: value => console.log('B:', value)
});

subject.next(100);

//-------------------------------


const subject2 = new Subject();

subject2.next(10);   // subject is stateless value lost forever

subject2.subscribe({
  next: value => console.log(value)
});