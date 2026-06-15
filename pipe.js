import { of, pipe, map, filter, tap, take } from "rxjs";
import { distinctUntilChanged } from "rxjs";


let obs = of(1, 2, 3, 4, 5)

obs
    .pipe(
        tap(val => console.log(val)),
        map(x => x * 7),
        filter(x => x % 1 == 0),
        take(3),
    )
    .subscribe({
        next: (val) => console.log(val)
    })


of(1, 1, 1, 2, 2, 3, 3, 3)
  .pipe(
    distinctUntilChanged()
  )
  .subscribe(console.log);