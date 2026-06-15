# RxJS Interview & Revision Notes

---

# 1. Why RxJS Exists

Before RxJS, JavaScript had:

## Synchronous Programming

```js
const user = {
  name: 'John'
};

console.log(user.name);
```

---

## Callback-Based Async

```js
setTimeout(() => {
  console.log('Done');
}, 1000);
```

Problems:

* Callback Hell
* Difficult error handling
* Poor composition

---

## Promises

```js
fetch('/users')
  .then(res => res.json())
  .then(console.log);
```

Promises solved callback hell.

However:

### Promise Limitation

A Promise can produce only ONE value.

```txt
Future One Value
```

Example:

```js
fetch('/users');
```

Eventually:

```txt
User Data
```

Then it completes.

---

# Why Observable?

Many real-world things produce multiple values:

* Mouse clicks
* Keyboard events
* Router events
* Form changes
* WebSocket messages
* Stock prices
* Timers

These are streams.

Observable represents:

```txt
Future Stream Of Values
```

---

# Promise vs Observable

| Feature            | Promise | Observable |
| ------------------ | ------- | ---------- |
| Values             | One     | Many       |
| Lazy               | No      | Yes        |
| Cancelable         | No      | Yes        |
| Stream Support     | No      | Yes        |
| Multiple Emissions | No      | Yes        |

---

# Most Important Interview Answer

```txt
Promise = Future One Value

Observable = Future Stream Of Values
```

---

# 2. Observable

Create:

```js
const observable = new Observable(subscriber => {
  subscriber.next(1);
  subscriber.next(2);
  subscriber.next(3);
});
```

Observable is:

```txt
Lazy
```

Nothing executes until:

```js
observable.subscribe(...)
```

---

# 3. Observer

Observer receives notifications.

Structure:

```js
{
  next: value => {},
  error: err => {},
  complete: () => {}
}
```

---

# 4. Subscriber

Inside Observable:

```js
new Observable(subscriber => {

})
```

Subscriber is used to emit values.

Methods:

```js
subscriber.next(value);

subscriber.error(error);

subscriber.complete();
```

---

# 5. Observable Lifecycle

```txt
subscribe()

↓

0..N next()

↓

either

complete()

or

error()
```

Never both.

Valid:

```txt
next
next
complete
```

Valid:

```txt
next
next
error
```

Invalid:

```txt
next
error
complete
```

---

# 6. subscribe()

Most Common Form:

```js
observable.subscribe({
  next: value => {},
  error: err => {},
  complete: () => {}
});
```

Returns:

```js
const subscription =
  observable.subscribe(...);
```

Return Type:

```txt
Subscription
```

---

# 7. Subscription

Represents connection between:

```txt
Observable
↔
Observer
```

Stop listening:

```js
subscription.unsubscribe();
```

Arguments:

```txt
None
```

---

# 8. Teardown Logic

Observable can return cleanup logic.

```js
const observable = new Observable(subscriber => {

  const id = setInterval(() => {
    subscriber.next(Date.now());
  }, 1000);

  return () => {
    clearInterval(id);
  };

});
```

Cleanup runs when:

* unsubscribe()
* complete()
* error()

---

# Interview Gotcha

unsubscribe() only disconnects the subscriber.

Actual cleanup occurs only if teardown logic exists.

---

# 9. Cold vs Hot Observables

## Cold Observable

Every subscriber gets a new execution.

```js
observable.subscribe();

observable.subscribe();
```

Produces:

```txt
Execution #1

Execution #2
```

Examples:

* HTTP Requests
* AJAX Calls
* API Calls

Angular:

```ts
this.http.get(...)
```

is Cold.

---

## Hot Observable

One producer shared by many subscribers.

```txt
Producer
   |
   +---- A
   |
   +---- B
```

Examples:

* Click Events
* Router Events
* Form Events
* Subjects

---

# Interview Gotcha

Multiple subscriptions to:

```ts
this.http.get(...)
```

can trigger multiple HTTP requests.

---

# 10. Subject

Subject is both:

```txt
Observable
+
Observer
```

Create:

```js
const subject = new Subject();
```

Methods:

```js
subject.next(value);

subject.error(err);

subject.complete();

subject.subscribe(...);
```

---

# Subject Behavior

```js
subject.next(10);

subject.subscribe(...);
```

Output:

```txt
Nothing
```

Reason:

```txt
Subject does NOT remember previous values.
```

---

# 11. BehaviorSubject

Create:

```js
const subject =
  new BehaviorSubject(initialValue);
```

Example:

```js
new BehaviorSubject(0);
```

Requires:

```txt
Initial Value
```

---

# BehaviorSubject Superpower

Stores latest value.

New subscriber immediately receives:

```txt
Current Value
```

Example:

```js
const subject =
  new BehaviorSubject(0);

subject.next(100);

subject.subscribe(console.log);
```

Output:

```txt
100
```

---

Additional Method:

```js
subject.getValue();
```

Returns current value.

---

# Angular Usage

Most common RxJS type used for:

* State Management
* User Data
* Shared Services

---

# 12. ReplaySubject

Create:

```js
new ReplaySubject(bufferSize);
```

Example:

```js
new ReplaySubject(3);
```

Stores:

```txt
Last N Values
```

Example:

```txt
1
2
3
4
```

ReplaySubject(3):

New subscriber gets:

```txt
2
3
4
```

---

# 13. AsyncSubject

Stores only final value.

Emits only after:

```js
complete();
```

Example:

```txt
1
2
3
complete
```

Output:

```txt
3
```

---

# Subject Family Summary

| Type            | Stores        |
| --------------- | ------------- |
| Subject         | Nothing       |
| BehaviorSubject | Latest Value  |
| ReplaySubject   | Last N Values |
| AsyncSubject    | Final Value   |

---

# 14. pipe()

Used to chain operators.

```js
observable.pipe(...)
```

Arguments:

```txt
Operator Functions
```

Returns:

```txt
New Observable
```

Important:

Operators never mutate original Observable.

---

# 15. map()

Purpose:

```txt
Transform Values
```

Example:

```js
of(1,2,3)
  .pipe(
    map(x => x * 10)
  );
```

Output:

```txt
10
20
30
```

Equivalent to:

```js
Array.map()
```

---

# 16. filter()

Purpose:

```txt
Remove Values
```

Example:

```js
filter(x => x > 10)
```

Must return:

```txt
Boolean
```

---

# 17. tap()

Purpose:

```txt
Observe Values
```

Does NOT modify stream.

Perfect for:

* Debugging
* Logging
* Analytics

Example:

```js
tap(value => {
  console.log(value);
});
```

---

# Interview Gotcha

Use:

```js
tap()
```

for logging.

Not:

```js
map()
```

---

# 18. take()

Purpose:

```txt
Take first N values
Then complete
```

Example:

```js
take(3)
```

Output:

```txt
0
1
2
```

Then completes automatically.

---

# Angular Usage

```ts
route.params
  .pipe(
    take(1)
  )
```

Get first value only.

---

# 19. distinctUntilChanged()

Purpose:

```txt
Ignore consecutive duplicates
```

Example:

Input:

```txt
1
1
1
2
2
3
```

Output:

```txt
1
2
3
```

---

# Interview Gotcha

Only compares with:

```txt
Immediately Previous Value
```

Not all historical values.

---

# 20. debounceTime()

Purpose:

```txt
Wait For Silence
```

Example:

```js
debounceTime(500)
```

Means:

```txt
Wait 500ms
Emit latest value
```

---

# Angular Search Box Pattern

```ts
valueChanges.pipe(
  debounceTime(500),
  distinctUntilChanged()
)
```

Very common interview question.

---

# 21. Higher-Order Observables

Observable emitting Observables.

```txt
Observable
   |
   V
Observable
```

This leads to:

* switchMap
* mergeMap
* concatMap
* exhaustMap

---

# 22. switchMap()

Rule:

```txt
Cancel Previous
Keep Latest
```

Perfect For:

* Search
* Autocomplete
* Route Changes

Mental Model:

```txt
Latest Wins
```

---

# 23. mergeMap()

Rule:

```txt
Run Everything
```

No cancellation.

Perfect For:

* Parallel Processing
* Multiple Saves
* Sending Emails

Mental Model:

```txt
Everything Matters
```

---

# 24. concatMap()

Rule:

```txt
Queue Requests
```

One at a time.

Perfect For:

* Ordered Operations
* Transactions
* Sequential APIs

Mental Model:

```txt
Preserve Order
```

---

# 25. exhaustMap()

Rule:

```txt
Ignore New
While Busy
```

Perfect For:

* Login Button
* Submit Button
* Prevent Double Click

Mental Model:

```txt
Busy Right Now
```

---

# Famous Interview Table

| Operator   | When New Value Arrives |
| ---------- | ---------------------- |
| switchMap  | Cancel Previous        |
| mergeMap   | Run Both               |
| concatMap  | Queue                  |
| exhaustMap | Ignore New             |

---

# Most Common Angular Operator Chain

```ts
this.searchControl.valueChanges
  .pipe(
    debounceTime(500),
    distinctUntilChanged(),
    switchMap(search =>
      this.http.get(...)
    )
  )
  .subscribe();
```

---

# Senior Developer Gotchas

## Gotcha #1

Observable is Lazy.

```js
const obs =
  this.http.get(...);
```

Does NOT execute.

Requires:

```js
subscribe()
```

---

## Gotcha #2

Multiple subscriptions can cause multiple HTTP requests.

```ts
http.get(...)
```

is Cold.

---

## Gotcha #3

BehaviorSubject requires initial value.

```js
new BehaviorSubject(...)
```

Cannot omit argument.

---

## Gotcha #4

tap() does NOT modify data.

---

## Gotcha #5

map() must return transformed value.

---

## Gotcha #6

switchMap cancels previous inner Observable.

Excellent for search.

Terrible for operations that must complete.

---

## Gotcha #7

mergeMap can cause race conditions.

Responses may arrive in different order.

---

## Gotcha #8

concatMap preserves order but can be slower because requests are sequential.

---

## Gotcha #9

exhaustMap is perfect for preventing duplicate button clicks.

---

# Interview One-Line Definitions

Observable:

> Lazy stream of values over time.

Subject:

> Observable + Observer.

BehaviorSubject:

> Subject that remembers latest value.

ReplaySubject:

> Subject that remembers last N values.

AsyncSubject:

> Subject that emits final value on completion.

Cold Observable:

> New execution per subscriber.

Hot Observable:

> Shared execution among subscribers.

switchMap:

> Cancel previous and switch to latest.

mergeMap:

> Run everything concurrently.

concatMap:

> Queue and preserve order.

exhaustMap:

> Ignore new values while busy.

pipe():

> Creates a new Observable by applying operators.

tap():

> Observe without modifying.

debounceTime():

> Wait for silence before emitting.

distinctUntilChanged():

> Ignore consecutive duplicates.

take():

> Take N values and complete.
