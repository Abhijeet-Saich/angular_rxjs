import { Observable } from "rxjs";


const observable = new Observable(subscriber => {

  console.log('Fetching Data');

  subscriber.next('Users');

  subscriber.complete();

});


observable.subscribe();
observable.subscribe();
observable.subscribe();