# Multiple Threads Sheet

Objects provide a way to divide program up into independent sections often. there is also a need to turn a program into separate, independently-running subtasks.

![Screenshot 2025-12-16 at 1.52.20 PM.png](Multiple%20Threads%20Sheet/Screenshot_2025-12-16_at_1.52.20_PM.png)

Each of these independent subtasks is called a 'thread", and can be programmed as if each thread runs but itself and has the CPU to itself. Some underlying mechanism is actually dividing the CPU time for the tasks, but in general, the programmer does not have to think about it, which makes programming with multiple threads a much easier task.

Some definitions are useful at this point. A "process' is a self-contained running program with its own address space. A 'multitasking' operating system is capable of running more than one process at a time, while making it look like all tasks are running concurrently, but in fact each one is periodically given some CPU time.

A thread is a sequential flow of control within a process. A single process can thus have multiple concurrently executing threads.

There are many possible uses for multithreading, but in general, part of the program will be tied to a particular event or resource, and ideally, other parts of the program would not want to wait for another part to complete. So a thread is associated with the use of the event or resource and let it run independently of the main program.

The value of a multithreaded environment is best understood in contrast with its counterpart. Single-threaded systems use an 'event loop' approach with 'polling". In this model, a single thread of control runs in an infinite 1oop, polling a single event queue to decide what to do next. Once the polling mechanism returns with, say, a signal that a button has been pressed, then the event loop dispatches control to the appropriate event handler.
Until this event handler returns, nothing else can happen in the system. This wastes CPU time. It can result in one part of a program dominating the system and preventing any other events from being processed. In general, in a single-threaded environment, when a thread "blocks" (that is suspends execution because it is waiting for some resource, the entire program stops running.

The benefit of multithreading is that the main loop/polling mechanism is eliminated. One thread can pause without stopping other parts of the program.

Threads can exist in several states:

![Screenshot 2025-12-16 at 1.55.49 PM.png](Multiple%20Threads%20Sheet/Screenshot_2025-12-16_at_1.55.49_PM.png)

At any time, a thread is said to be in one of several thread state" as indicated on the diagram.

Assume that a thread has just been created and is in the 'Born' state. The thread remains in this state until the thread's start method is called; this causes the thread to enter the Ready state. The highest-priority ready thread enters the Running' state when the system assigns the CPU to begin execution of the thread. A thread enters the «Terminated' state when its run method completes, or when the stop method called for it a 'Terminated state thread will eventually be disposed of by the system.

One common way for a "Running' thread to enter the "Blocked" state is when the thread issues an input/output request. In this case, a 'Blocked' thread transfers to the Ready state when the I/O it is witaing for completes. A "Blocked' thread cannot use the CPU even if it is available.

When a "Running' thread's sleep method is called, that thread enters the / Sleeping' state. A"Sleeping' thread transfers to the 'Ready" state after the designated sleep time expires. A Sleeping' thread cannot use the CPU even if it is available.

When a "Running' thread's suspend method is called, that thread enters the Suspend" state. A Suspended thread transfers to the "Ready' state when its resume method is called by another thread. A 'Suspended' thread cannot use a CPU even if one is available.

When a Running' thread calls wait the thread enters the Waiting' state where it waits in a queue associated with a particular object on which wait was called. The first thread in the Waiting' queue for a particular object transfers to the "Ready" state on a call to notify issued by another thread associated with that object. Every thread in the Waiting' queue for a given object transfers to the "Ready" state on a call to notifyAll by another thread associated with that object.

A thread enters the "Terminated" state when its run method completes or its stop method is called.

### Thread Priorities

A priority assign to each thread determines how that thread should be treated with respect to the others. Thread priorities are integers that specify the relative priority of one thread to another. A thread's priority is used to decide when to switch from one running thread to the next. This is called a context switch.

The rules, which govern context switching, are:

a thread can voluntarily give up the CPU. This done by explicitly yielding, sleeping, or blocking on pending I/O. In this scenario, all other threads are examined, and the highest-priority thread that is ready to run is given the CPU.

a thread can be pre-empted by a higher-priority thread, In this case, a low-priority thread that does not yield the CPU is simply pre-empted, no matter what it is doing, by a higher-priority thread. Basically, as soon as a higher-priority thread wants to run, it will. This is called preemptive multitasking”.

In case where two threads with the same priority are competing for the CPU, they are usually time-sliced automatically in round-robin fashion.

It is the job of the scheduler to keep a highest-priority thread running at all times, and if several equal priority threads need to run, operates a time-slice algorithm.

An illustration of Thread Priority Scheduling:

![Screenshot 2025-12-16 at 2.01.59 PM.png](Multiple%20Threads%20Sheet/Screenshot_2025-12-16_at_2.01.59_PM.png)

```java
// Use of Multiple Threads Printing at Different Intervals
public class PrintTest {

    public static void main( String args []) {
        PrintThread thread1, thread2, thread3, thread4;

        thread1 = new PrintThread();
        thread2 = new PrintThread();
        thread3 = new PrintThread();
        thread4 = new PrintThread();

        thread1.start ();
        thread2.start();
        thread3.start();
        thread4.start ();
    }
}

class PrintThread extends Thread {
    int sleepTime;
    // PrintThread constructor assigns name to thread
    // by calling Thread constructor.-
    public PrintThread() {
        // sleep between 0 and 5 seconds
        sleepTime = (int) (Math.random() * 5000);
        System.out.println("Name:" + getName() +"; sleep: " + sleepTime);
    }

    // execute the thread
    public void run() {
        //put thread to sleep for random interval try
        try {
            Thread.sleep(sleepTime);

        } catch (InterruptedException exception) {
            System.err.println(exception.toString());
        }
        // print thread name
        System.out.println(getName());
    }
}

```

The output is:

![Screenshot 2025-12-16 at 2.27.24 PM.png](Multiple%20Threads%20Sheet/Screenshot_2025-12-16_at_2.27.24_PM.png)

Class `PrintThread` - which inherits from Thread - consists of instance variable sleepTime, a constract and a run method. Variable sleepTime stores a random integer value chosen when a PrintThread obj is constructed. Each PrintThread object sleeps for the amount of time specified by sleepTime then outputs its name.

The Print Thread constructor initialises sleepTime tola tandom integer between and and 5000(0 to 5 seconds). Then, the name of the thread and the value of sleepTime are output to show the values for the particular PrintThread being constructed. The default constructor of class Thread automatically creates a name of the form Thread for each PrinThread object. The value of # begins from 1 for the first thread created and is incremented by one each time.

When a PrintThread's start method (inherited from Thread) is invked, the Print Thread object enters the ready state. When the system assigns the CPU to the Print Thread object, it enters the running state and its nin method begins execution. Method run invokes the sleep method that immediately puts the object into a sleeping state. When the object awakets, it is placed into the ready state again until it is assigned the CPU. When the PrintThread object enters the running state again, it outputs its name, its run method terminates and the thread object enter the terminated state:

Note the sleep method can throw an InterruptedException, therefore sleep must be called in a try block.

Class PrintTest's main method instaiates four Print Thread objects and invokes the Thread class start method on each one to place all four Print Thread objects in a ready state.

Note the program terminates execution when the last PrintThread awakens and prints its name.

### Thread Synchronization

Since multithreading introduces an asynchronous behaviour to a program, there has to be a way to enforce synchronism when required.

For example, if two threads need to communicate in order to share data, there must be a way to ensure that they do not conflict with one another (ie one thread must be prevented from writing data while the other thread is in the middle of reading it ).

A mechanism for controlling synchronisation is called a "monitor". A monitor can hold only one thread, and once a thread enters the monitor, all other threads must wait until the first exits.

Each object has its own implicit monitor that is automatically entered when one of the objects synchronised methods is called. Once athread is inside a synchronised method, no other thread can call any other synchronised methodion the same object. This enables clear and concise multithreaded programs to be developed.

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

![Screenshot 2025-12-15 at 11.52.53 AM.png](Screenshot_2025-12-15_at_11.52.53_AM.png)

```java
// This program is synchronized.
class Callme {

    synchronized void call(String msg) {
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
        } catch (InterruptedException e) {
            System.out.println("Interrupted");
        }
    }
}
```

![Screenshot 2025-12-15 at 12.00.27 PM.png](Screenshot_2025-12-15_at_12.00.27_PM.png)