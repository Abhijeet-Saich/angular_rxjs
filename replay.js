import { ReplaySubject, AsyncSubject } from "rxjs";

const subject = new ReplaySubject(3);

subject.next(1);
subject.next(2);
subject.next(3);
subject.next(4);

subject.subscribe(v => console.log(v));


// ---------------------------------------------------------------------


const subjectAsync = new AsyncSubject();

subjectAsync.subscribe(v => console.log(v));

subjectAsync.next(10);
subjectAsync.next(20);
subjectAsync.next(30);

subjectAsync.complete();