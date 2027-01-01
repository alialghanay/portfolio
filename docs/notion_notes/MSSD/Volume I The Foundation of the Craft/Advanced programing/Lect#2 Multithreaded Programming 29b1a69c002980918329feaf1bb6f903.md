# Lect#2 Multithreaded Programming

# Introduce MultiThreading

Java provides built-in support for multithreaded programming. A multithreaded program contains two or more parts that can run concurrently. Each part of such a program is called a thread, and each thread defines a separate path of execution. Thus, multithreading is a specialized form of multitasking.

## Multi Tasking vs Multi Threading

|  | Multi Tasking | Multi Threading |
| --- | --- | --- |
| Preformed By | CPU | Program |
| Base | Process-based | Thread-based |
| Smallest Unit of Code | Program | Thread |
| Can Run/Perform | Programs | Tasks |
| Deals/Handles with | Big Picture | Details |
| Task Weight | Heavy weight | Lighter Weight |
| Context Switching | Costly | lower in Cost |
| Communication | Expensive and Limited | Inexpensive  |
| Controlled By | OS | Programming Language ( Java ) |

![image.png](Lect#2%20Multithreaded%20Programming/image.png)

![image.png](Lect#2%20Multithreaded%20Programming/image%201.png)

# The Java Thread Model

The Java run-time system depends on threads for many things, and all the class libraries are designed with multithreading in mind. In fact, Java uses threads to enable the entire environment to be asynchronous. This helps reduce inefficiency by preventing the waste of CPU cycles.

Threads exist in several states:

- `running`
- `ready` to `run` as soon as it gets CPU time.
- A running thread can be `suspended` .
- `blocked` when waiting for a resource.
- At any time, a thread can be `terminated` , Once `terminated`, a thread cannot be `resumed`.

## Thread Priorities

Java assigns to each thread a priority that determines how that thread should be treated with respect to the others.

Thread priorities are integers that specify the relative priority of one thread to another. As an absolute value, a priority is meaningless; a higher-priority thread doesn’t run any faster than a lower-priority thread if it is the only thread running. Instead, a thread’s priority is used to decide when to switch from one running thread to the next. This is called a `context switch`.

### The rules that determine when a context switch takes place are simple:

- A `thread can voluntarily relinquish control`. This is done by explicitly yielding, sleeping, or blocking on pending I/O. In this scenario, all other threads are examined, and the highest-priority thread that is ready to run is given the CPU.
- A `thread can be preempted by a higher-priority thread`. In this case, a lower-priority thread that does not yield the processor is simply preempted—no matter what it is doing— by a higher-priority thread. Basically, as soon as a higher-priority thread wants to run, it does. This is called `preemptive multitasking`.

In cases where two threads with the same priority are competing for CPU cycles, the situation is a bit complicated.

| In Windows  | In Other Os |
| --- | --- |
| Threads of equal
priority are time-sliced automatically in round-robin fashion | threads of equal priority must voluntarily yield control to their peers. If they don’t, the other threads will not run. |

# Synchronization

Because multithreading introduces an asynchronous behavior to your programs, there must be a way for you to enforce synchronicity when you need it.

Java implements an elegant twist on an age-old model of interprocess synchronization:

- the `monitor` You can think of a monitor as a very small box that can hold only one thread. Once a thread enters a monitor, all other threads must wait until that thread exits the monitor.
- In Java, there is no class `Monitor;` instead, each object has its own implicit monitor that is automatically entered when one of the object’s synchronized methods is called. Once a thread is inside a synchronized method, no other thread can call any other synchronized method on the same object.

# Messaging

Java’s messaging system allows a thread to enter a synchronized method on an object, and then wait there until some other thread explicit notifies it to come out.

# the Thread Class and the Runnable Interface

To create a new `thread` , your program will either extend the `Thread` or implement the `Runnable` Interface.

The `Thread` class defines several methods that help manage threads, several of those are shown here:

| Method | Meaning |
| --- | --- |
| getName | Obtain a thread’s name |
| getPriority | Obtain a thread’s Priority |
| isAlive | Determine if a thread is still running |
| join | wait for a thread to terminate  |
| run | entry point for the thread |
| sleep | Suspend a thread for a period of time |
| start | start a thread by calling its run method— |

# The Main Thread

When a Java program starts up, one thread begins running immediately. This is usually
called the `main thread` of your program, because it is the one that is executed when your
program begins. The main thread is important for two reasons:

- It is the thread from which other “child” threads will be spawned.
- Often, it must be the last thread to finish execution because it performs various
shutdown actions.

```java
// Controlling the main Thread.
class CurrentThreadDemo {
	public static void main(String args[]) {
		Thread t = Thread.currentThread();
		System.out.println("Current thread: " + t);
		// change the name of the thread
		t.setName("My Thread");
		System.out.println("After name change: " + t);
		try {
			for(int n = 5; n > 0; n--) {
				System.out.println(n);
				Thread.sleep(1000);
			}
		} catch (InterruptedException e) {
			System.out.println("Main thread interrupted");
		}
	}
}
```

![Screenshot 2025-12-15 at 10.08.28 AM.png](Lect#2%20Multithreaded%20Programming/Screenshot_2025-12-15_at_10.08.28_AM.png)

> Notice: the output produced when t is used as an argument to `println( )`. This displays, in order: the name of the thread, its priority, and the name of its group. By default, the name of the main thread is main. Its priority is 5, which is the default value, and main is also the name of the group of threads to which this thread belongs. A `thread group` is a data structure that controls the state of a collection of threads as a whole. After the name of the thread is changed, t is again output. This time, the new name of the thread is displayed.
> 

- to get the current thread you have to use the method :

```java
static Thread currentThread( )
```

- to suspend the thread you have to use the method:

```java
static void sleep(long milliseconds) throws InterruptedException
// or 
static void sleep(long milliseconds, int nanoseconds) throws InterruptedException
```

- to control the name of the thread you have to use:

```java
final void setName(String threadName)
final String getName( )
```

# Implementing Runnable

To implement Runnable, a class need only implement a single method called run( ), which is declared like this:

```java
public void run( )
```

<aside>
💡

Inside `run( )`, you will define the code that constitutes the new thread.

It is important to understand that `run( )` can call other methods, use other classes, and declare variables, just like the `main thread` can.

The only difference is that `run( )` establishes the entry point for another, concurrent thread of execution within your program.

**This thread will end when `run( )` `returns`.**

</aside>

- After you create a class that implements Runnable, you will instantiate an object of type Thread from within that class. Thread defines several constructors. The one that we will use is shown here:

```java
Thread(Runnable threadOb, String threadName)
```

After the new thread is created, it will not start running until you call its start( ) method:

```java
void start( ) 
```

Here is an example that creates a new thread and starts it running:

```java
// Create a second thread.
class NewThread implements Runnable {
	
	Thread t;
	
	NewThread() {
		// Create a new, second thread
		t = new Thread(this, "Demo Thread");
		System.out.println("Child thread: " + t);
		t.start(); // Start the thread
	}
	
	// This is the entry point for the second thread.
	public void run() {
		
		try {
			for(int i = 5; i > 0; i--) {
				System.out.println("Child Thread: " + i);
				Thread.sleep(500);
			}
		} catch (InterruptedException e) {
			System.out.println("Child interrupted.");
		}
		
		System.out.println("Exiting child thread.");
	}
	
}

class ThreadDemo {
	
	public static void main(String args[ ] ) {
		new NewThread(); // create a new thread
		try {
			for(int i = 5; i > 0; i--) {
				System.out.println("Main Thread: " + i);
				Thread.sleep(1000);
			}
		} catch (InterruptedException e) {
			System.out.println("Main thread interrupted.");
		}
		System.out.println("Main thread exiting.");
	}
	
}
```

![Screenshot 2025-12-15 at 10.32.27 AM.png](Lect#2%20Multithreaded%20Programming/Screenshot_2025-12-15_at_10.32.27_AM.png)

> Your output may vary based upon the specific execution environment.
> 

# Extending Thread

The second way to create a thread is to create a new class that extends Thread, and then to create an instance of that class. The extending class must `override` the `run( )` method:

Here is the preceding program rewritten to extend Thread:

```java
// Create a second thread by extending Thread
class NewThread extends Thread {
	
	NewThread() {
	// Create a new, second thread
		super("Demo Thread");
		System.out.println("Child thread: " + this);
		start(); // Start the thread
	}
	
	// This is the entry point for the second thread.
	@Override
	public void run() {
	
	try {
		for(int i = 5; i > 0; i--) {
			System.out.println("Child Thread: " + i);
			Thread.sleep(500);
		}
	} catch (InterruptedException e) {
		System.out.println("Child interrupted.");
	}
	
	System.out.println("Exiting child thread.");
	}
}

class ExtendThread {
	public static void main(String args[]) {
		new NewThread(); // create a new thread
	
	try {
		for(int i = 5; i > 0; i--) {
			System.out.println("Main Thread: " + i);
			Thread.sleep(1000);
		}
	} catch (InterruptedException e) {
		System.out.println("Main thread interrupted.");
	}
		System.out.println("Main thread exiting.");
	}
	
}
```

- This program generates the same output as the preceding version. As you can see, the child thread is created by instantiating an object of NewThread, which is derived from Thread.

<aside>
💡

Notice the call to `super( )` inside NewThread. This invokes the following form of the Thread constructor:

```java
public Thread(String threadName)
```

Here, `threadName` specifies the name of the thread.

</aside>

# Choosing an Approach

At this point, you might be wondering why Java has two ways to create child threads, and
which approach is better. The answers to these questions turn on the same point. The
Thread class defines several methods that can be overridden by a derived class. Of these
methods, the only one that must be overridden is run( ). This is, of course, the same
method required when you implement Runnable. Many Java programmers feel that classes
should be extended only when they are being enhanced or modified in some way. So, if you
will not be overriding any of Thread’s other methods, it is probably best simply to implement
Runnable. Also, by implementing Runnable, your thread class does not need to inherit
Thread, making it free to inherit a different class. Ultimately, which approach to use is up
to you. However, throughout the rest of this chapter, we will create threads by using classes
that implement Runnable.

# Using isAlive( ) and join( )

How can one thread know when another thread has ended?

Two ways exist to determine whether a thread has finished.

- First, you can call `isAlive( )`on the thread. This method is defined by Thread, and its general form is shown here:

```java
final boolean isAlive( )
```

The `isAlive( )` method returns `true` if the thread upon which it is called is still running. It
returns `false` otherwise.

- While `isAlive( )` is occasionally useful, the method that you will more commonly use to
wait for a thread to finish is called `join( )` .

```java
final void join( ) throws InterruptedException
```

This method waits until the thread on which it is called terminates. Its name comes from the concept of the calling thread waiting until the specified thread joins it.

Additional forms of `join( )` allow you to specify a maximum amount of time that you want to wait for the specified thread to terminate.

Here is an improved version of the preceding example that uses join( ) to ensure that
the main thread is the last to stop. It also demonstrates the isAlive( ) method.

```java
// Using join() to wait for threads to finish.
class NewThread implements Runnable {
	
	String name; // name of thread
	Thread t;
	
	NewThread(String threadname) {
		name = threadname;
		t = new Thread(this, name);
		System.out.println("New thread: " + t);
		t.start(); // Start the thread
	}
	
	// This is the entry point for thread.
	public void run() {
		try {
			for(int i = 5; i > 0; i--) {
				System.out.println(name + ": " + i);
				Thread.sleep(1000);
			}
		} catch (InterruptedException e) {
			System.out.println(name + " interrupted.");
		}
		System.out.println(name + " exiting.");
		}
	}
	
class DemoJoin {
	public static void main(String args[]) {
		NewThread ob1 = new NewThread("One");
		NewThread ob2 = new NewThread("Two");
		NewThread ob3 = new NewThread("Three");
		System.out.println("Thread One is alive: " + ob1.t.isAlive());
		System.out.println("Thread Two is alive: " + ob2.t.isAlive());
		System.out.println("Thread Three is alive: " + ob3.t.isAlive());
		// wait for threads to finish
		try {
			System.out.println("Waiting for threads to finish.");
			ob1.t.join();
			ob2.t.join();
			ob3.t.join();
		} catch (InterruptedException e) {
			System.out.println("Main thread Interrupted");
		}
		
		System.out.println("Thread One is alive: " + ob1.t.isAlive());
		System.out.println("Thread Two is alive: " + ob2.t.isAlive());
		System.out.println("Thread Three is alive: " + ob3.t.isAlive());
		System.out.println("Main thread exiting.");
	}
}
```

![Screenshot 2025-12-15 at 11.07.49 AM.png](Lect#2%20Multithreaded%20Programming/Screenshot_2025-12-15_at_11.07.49_AM.png)

![Screenshot 2025-12-15 at 11.09.28 AM.png](Lect#2%20Multithreaded%20Programming/Screenshot_2025-12-15_at_11.09.28_AM.png)

> As mentioned, often you will want the main thread to finish last. In the preceding examples,
this is accomplished by calling sleep( ) within main( ), with a long enough delay to ensure
that all child threads terminate prior to the main thread.
> 

# Thread Priorities

Thread priorities are used by the thread scheduler to decide when each thread should be
allowed to run.

| Theory | Practice |
| --- | --- |
| Over a given period of time, higher-priority threads get more CPU time than lower-priority threads. | The amount of CPU time a thread gets often depends on several factors besides priority (such as OS scheduling). A higher-priority thread can preempt a lower-priority thread. |
| Threads of equal priority should get equal access to the CPU. | Over a given period of time, higher-priority threads get more CPU time than lower-priority threads. |
- To set a thread’s priority, use the setPriority( ) method, which is a member of Thread. This is its general form:

```java
final void setPriority(int level)
```

- You can obtain the current priority setting by calling the getPriority( ) method of
Thread, shown here:

```java
final int getPriority( )
```

| **Priority Constant** | **Value** | **Description** |
| --- | --- | --- |
| `Thread.MIN_PRIORITY` | 1 | Lowest priority a thread can have |
| `Thread.NORM_PRIORITY` | 5 | Default priority for a thread |
| `Thread.MAX_PRIORITY` | 10 | Highest priority a thread can have |

# Synchronization

When two or more threads need access to a shared resource, they need some way to ensure that the resource will be used by only one thread at a time. The process by which this is achieved is called `synchronization`.

Key to synchronization is the concept of the monitor. A `monitor` is an object that is used as a mutually exclusive lock.

You can synchronize your code in either of two ways. Both involve the use of the `synchronized` keyword, and both are examined here.

## Using Synchronized Methods

```java
// This program is not synchronized.
class Callme {
	void call(String msg) {
		System.out.print("[" + msg);
		try {
			Thread.sleep(1000);
		} catch(InterruptedException e) {
			System.out.println("Interrupted");
		}
		System.out.println("]");
	}
}

class Caller implements Runnable {
	
	String msg;
	Callme target;
	Thread t;
	
	public Caller(Callme targ, String s) {
		target = targ;
		msg = s;
		t = new Thread(this);
		t.start();
	}
	
	public void run() {
		target.call(msg);
	}
}

class Synch {
	
	public static void main(String args[]) {
		Callme target = new Callme();
		Caller ob1 = new Caller(target, "Hello");
		Caller ob2 = new Caller(target, "Synchronized");
		Caller ob3 = new Caller(target, "World");
		
		// wait for threads to end
		try {
			ob1.t.join();
			ob2.t.join();
			ob3.t.join();
		} catch(InterruptedException e) {
			System.out.println("Interrupted");
		}
		
	}
}
```

![Screenshot 2025-12-15 at 11.52.53 AM.png](Lect#2%20Multithreaded%20Programming/Screenshot_2025-12-15_at_11.52.53_AM.png)

<aside>
💡

As you can see, by calling `sleep( )`, the `call( )` method allows execution to switch to another thread.

This results in the mixed-up output of the three message strings.

In this program, nothing exists to stop all three threads from calling the same method, on the same object, at the same time.

This is known as a `race condition`, because the three threads are racing each other to complete the method.

This example used `sleep( )` to make the effects repeatable and obvious.

In most situations, a `race condition` is more subtle and less predictable, because you can’t be sure when the context switch will occur.

This can cause a program to run right one time and wrong the next.

</aside>

### To fix the preceding program, you must `serialize` access to `call( )`.

That is, you must restrict its access to only one thread at a time. To do this, you simply need to precede call( )’s definition with the keyword synchronized, as shown here:

```java
class Callme {
	synchronized void call(String msg) {
	...
```

This prevents other threads from entering `call( )` while another thread is using it.

After `synchronized` has been added to `call( )`, the output of the program is as follows:

![Screenshot 2025-12-15 at 12.00.27 PM.png](Lect#2%20Multithreaded%20Programming/Screenshot_2025-12-15_at_12.00.27_PM.png)

## The synchronized Statement

This is the general form of the synchronized statement:

```java
synchronized(objRef) {
	// statements to be synchronized
}
```

Here is an alternative version of the preceding example, using a synchronized block within the `run( )` method:

```java
// This program uses a synchronized block.
class Callme {
	
	void call(String msg) {
	
	System.out.print("[" + msg);
	
	try {
		Thread.sleep(1000);
	} catch (InterruptedException e) {
		System.out.println("Interrupted");
	}
	
	System.out.println("]");
	}
	
}

class Caller implements Runnable {
	
	String msg;
	Callme target;
	Thread t;

	public Caller(Callme targ, String s) {
		target = targ;
		msg = s;
		t = new Thread(this);
		t.start();
	}
	
	// synchronize calls to call()
	public void run() {
		synchronized(target) { // synchronized block
			target.call(msg);
		}
	}
}

class Synch1 {
	public static void main(String args[]) {
		Callme target = new Callme();
		Caller ob1 = new Caller(target, "Hello");
		Caller ob2 = new Caller(target, "Synchronized");
		Caller ob3 = new Caller(target, "World");
		// wait for threads to end
		try {
			ob1.t.join();
			ob2.t.join();
			ob3.t.join();
		} catch(InterruptedException e) {
			System.out.println("Interrupted");
		}
	}
}
```

<aside>
💡

this way is used for classes does not use synchronized methods.
Further, this class was not created by you, but by a third party, and you do not have access to the source code.

</aside>

# Interthread Communication

multithreading replaces event loop programming by dividing your tasks into discrete, logical units.

Threads also provide a secondary benefit: they do away with polling.

> `Polling` is usually implemented by a loop that is used to check some condition
repeatedly. This wastes CPU time!
> 

Java includes an elegant interprocess communication mechanism via the `wait( )`, `notify( )`, and `notifyAll( )` methods.

All three methods can be called only from within a `synchronized` context.

the rules for using these methods are:

- `wait( )` tells the calling thread to give up the monitor and go to sleep until some other thread enters the same monitor and calls `notify( )` or `notifyAll( )`.
- `notify( )` wakes up a thread that called `wait( )` on the same object.
- `notifyAll( )` wakes up all the threads that called `wait( )` on the same object. One of
the threads will be granted access.

These methods are declared within Object, as shown here:

```java
final void wait( ) throws InterruptedException
final void notify( )
final void notifyAll( )
```

Although `wait( )` normally waits until `notify( )` or `notifyAll( )` is called, **there is a possibility that in very rare cases the waiting thread could be awakened due to a `*spurious wakeup`.***

> Oracle recommends that calls to `wait( )` should take place within a `loop` that checks the condition on which the thread is waiting. The following example shows this technique.
> 

class Q stands for class Queue.

class PC stands for class Producer Consumer.

```java
// An incorrect implementation of a producer and consumer.
class Q {

	int n;
	
	synchronized int get() {
		System.out.println("Got: " + n);
		return n;
	}
	
	synchronized void put(int n) {
		this.n = n;
		System.out.println("Put: " + n);
	}
}

class Producer implements Runnable {
	
	Q q;
	
	Producer(Q q) {
		this.q = q;
		new Thread(this, "Producer").start();
	}
	
	public void run() {
		int i = 0;
		while(true) {
			q.put(i++);
		}
	}
}

class Consumer implements Runnable {

	Q q;

	Consumer(Q q) {
		this.q = q;
		new Thread(this, "Consumer").start();
	}
	
	public void run() {
		while(true) {
			q.get();
		}
	}
}

class PC {
	public static void main(String args[]) {
		Q q = new Q();
		new Producer(q);
		new Consumer(q);
		System.out.println("Press Control-C to stop.");
	}
}
```

![Screenshot 2025-12-15 at 12.32.53 PM.png](Lect#2%20Multithreaded%20Programming/Screenshot_2025-12-15_at_12.32.53_PM.png)

<aside>
💡

As you can see, after the producer put 1, the consumer started and got the same 1 five times in a row. Then, the producer resumed and produced 2 through 7 without letting the consumer have a chance to consume them. The proper way to write this program in Java is to use wait( ) and notify( ) to signal in both directions, as shown here:

</aside>

```java
class Q {
	
	int n;
	boolean valueSet = false;

	synchronized int get() {
		while(!valueSet)
		try {
			wait();
		} catch(InterruptedException e) {
			System.out.println("InterruptedException caught");
		}
		System.out.println("Got: " + n);
		valueSet = false;
		notify();
		return n;
	}
	
	synchronized void put(int n) {
			while(valueSet)
			try {
				wait();
			} catch(InterruptedException e) {
				System.out.println("InterruptedException caught");
			}
			this.n = n;
			valueSet = true;
			System.out.println("Put: " + n);
			notify();
		}
	}
	
	class Producer implements Runnable {
		
		Q q;
		
		Producer(Q q) {
			this.q = q;
			new Thread(this, "Producer").start();
		}
		
		public void run() {
			int i = 0;
			while(true) {
				q.put(i++);
			}
		}
	}
	
class Consumer implements Runnable {
	
	Q q;
	
	Consumer(Q q) {
		this.q = q;
		new Thread(this, "Consumer").start();
	}
	
	public void run() {
		while(true) {
			q.get();
		}
	}
}

class PCFixed {
	public static void main(String args[]) {
		Q q = new Q();
		new Producer(q);
		new Consumer(q);
		System.out.println("Press Control-C to stop.");
	}
}	
```

![Screenshot 2025-12-15 at 7.33.46 PM.png](Lect#2%20Multithreaded%20Programming/Screenshot_2025-12-15_at_7.33.46_PM.png)

# Deadlock

**`*deadlock*`**, is when two threads have a circular dependency on a pair of synchronized objects.

Deadlock is a difficult error to debug for two reasons:

- In general, it occurs only rarely, when the two threads time-slice in just the right way.
- It may involve more than two threads and two synchronized objects. (That is,
deadlock can occur through a more convoluted sequence of events than just
described.)

```java
// An example of deadlock.
class A {
	synchronized void foo(B b) {
			String name = Thread.currentThread().getName();
			System.out.println(name + " entered A.foo");
			
			try {
				Thread.sleep(1000);
			} catch(Exception e) {
				System.out.println("A Interrupted");
			}
			
			System.out.println(name + " trying to call B.last()");
			b.last();
		}
		
		synchronized void last() {
			System.out.println("Inside A.last");
		}
}

class B {
	synchronized void bar(A a) {
		
		String name = Thread.currentThread().getName();
		System.out.println(name + " entered B.bar");
		
		try {
			Thread.sleep(1000);
		} catch(Exception e) {
			System.out.println("B Interrupted");
		}
		
		System.out.println(name + " trying to call A.last()");
		a.last();	
	}
	
	synchronized void last() {
		System.out.println("Inside A.last");
	}
}

class Deadlock implements Runnable {
	
	A a = new A();
	B b = new B();
	
	Deadlock() {
		Thread.currentThread().setName("MainThread");
		Thread t = new Thread(this, "RacingThread");
		t.start();
		a.foo(b); // get lock on a in this thread.
		System.out.println("Back in main thread");
	}
	
	public void run() {
		b.bar(a); // get lock on b in other thread.
		System.out.println("Back in other thread");
	}
		
	public static void main(String args[]) {
		new Deadlock();
	}
}
```

![Screenshot 2025-12-15 at 7.52.06 PM.png](Lect#2%20Multithreaded%20Programming/Screenshot_2025-12-15_at_7.52.06_PM.png)

# Suspending, Resuming, and Stopping Threads

Sometimes, suspending execution of a thread is useful. For example, a separate thread can be used to display the time of day. If the user doesn’t want a clock, then its thread can be suspended. Whatever the case, suspending a thread is a simple matter. Once suspended,
restarting the thread is also a simple matter.

The following example illustrates how the wait( ) and notify( ) methods that are inherited from Object can be used to control the execution of a thread. Let us consider its operation.

The `NewThread` class contains a `boolean` instance variable named `suspendFlag`,
which is used to control the execution of the thread.

It is initialized to false by theconstructor.

The `run( )` method contains a synchronized statement block that checks `suspendFlag`.

If that variable is true, the `wait( )` method is invoked to suspend the execution of the thread.

The `mysuspend( )` method sets `suspendFlag` to `true`.

The `myresume( )` method sets `suspendFlag` to `false` and invokes `notify( )` to wake up the thread.

Finally, the `main( )` method has been modified to invoke the `mysuspend( )` and `myresume( )` methods.

```java
// Suspending and resuming a thread the modern way.
class NewThread implements Runnable {
	
	String name; // name of thread
	Thread t;
	boolean suspendFlag;
	
	NewThread(String threadname) {
		name = threadname;
		t = new Thread(this, name);
		System.out.println("New thread: " + t);
		suspendFlag = false;
		t.start(); // Start the thread
	}
	
	// This is the entry point for thread.
	public void run() {
		
		try {
			for(int i = 15; i > 0; i--) {
				System.out.println(name + ": " + i);
				Thread.sleep(200);
				
				synchronized(this) {
					while(suspendFlag) {
						wait();
					}
				}
			}
		} catch (InterruptedException e) {
			System.out.println(name + " interrupted.");
		}
		System.out.println(name + " exiting.");
	}
	
	synchronized void mysuspend() {
			suspendFlag = true;
		}
	
	synchronized void myresume() {
			suspendFlag = false;
			notify();
		}
}

class SuspendResume {
	public static void main(String args[]) {
		
		NewThread ob1 = new NewThread("One");
		NewThread ob2 = new NewThread("Two");
		
		try {
			Thread.sleep(1000);
			ob1.mysuspend();
			System.out.println("Suspending thread One");
			Thread.sleep(1000);
			ob1.myresume();
			System.out.println("Resuming thread One");
			ob2.mysuspend();
			System.out.println("Suspending thread Two");
			Thread.sleep(1000);
			ob2.myresume();
			System.out.println("Resuming thread Two");
		} catch (InterruptedException e) {
			System.out.println("Main thread Interrupted");
		}
		
		// wait for threads to finish
		try {
			System.out.println("Waiting for threads to finish.");
			ob1.t.join();
			ob2.t.join();
		} catch (InterruptedException e) {
			System.out.println("Main thread Interrupted");
		}
		
		System.out.println("Main thread exiting.");
	}
}
	
```

# Obtaining A Thread’s State

As mentioned earlier in this chapter, a thread can exist in a number of different states. You can obtain the current state of a thread by calling the getState( ) method defined by Thread. It is shown here:

```java
Thread.State getState( )
```

It returns a value of type `Thread.State` that indicates the state of the thread at the time at which the call was made.

| Value | State |
| --- | --- |
| BLOCKED | A thread that has suspended execution because it is waiting to acquire a lock. |
| NEW | A thread that has not begun execution. |
| RUNNABLE | A thread that either is currently executing or will execute when it
gains access to the CPU. |
| TERMINATED | A thread that has completed execution. |
| TIMED_WAITING  | A thread that has suspended execution for a specified period of
time, such as when it has called `sleep( )`. This state is also entered
when a timeout version of `wait( )` or `join( )` is called. |
| WAITING | A thread that has suspended execution because it is waiting for
some action to occur. For example, it is waiting because of a call to
a non-timeout version of `wait( )` or `join( )`. |

![Screenshot 2025-12-16 at 1.28.01 PM.png](Lect#2%20Multithreaded%20Programming/Screenshot_2025-12-16_at_1.28.01_PM.png)

<aside>
💡

# Enumerations

 an **`*enumeration*`** is a list of named constants.

```java
// An enumeration of apple varieties.
enum Apple {
	Jonathan, GoldenDel, RedDel, Winesap, Cortland
}
// other Example :

enum ThreadStates {
	BLOCKED, NEW, RUNNABLE, TERMINATED, TIMED_WAITING, WAITING
}
```

</aside>

# The Concurrency Utilities

the term concurrent program refers to a program that makes extensive, integral use of concurrently executing threads.

To begin to handle the needs of a concurrent program, `JDK 5` added the `concurrency utilities`, also commonly referred to as the `concurrent API` .

The most important addition was the Fork/Join Framework. The `Fork/Join Framework` facilitates the creation of programs that make use of multiple processors (such as those found in multicore systems). Thus, it streamlines the development of programs in  which two or more pieces execute with true simultaneity (that is, true parallel execution), not just time-slicing.

## The Concurrent API Packages

The concurrency utilities are contained in the java.util.concurrent package and in its two sub-packages:

- `java.util.concurrent`
- `java.util.concurrent.atomic` .
- `java.util.concurrent.locks`.

[Multiple Threads Sheet](Lect#2%20Multithreaded%20Programming/Multiple%20Threads%20Sheet%202cb1a69c00298066af0dda11f6f610aa.md)