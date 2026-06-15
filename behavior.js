import { BehaviorSubject } from "rxjs";

const subject = new BehaviorSubject(0);

subject.subscribe(v => console.log('A', v));

subject.next(1);

subject.next(2);

subject.subscribe(v => console.log('B', v));