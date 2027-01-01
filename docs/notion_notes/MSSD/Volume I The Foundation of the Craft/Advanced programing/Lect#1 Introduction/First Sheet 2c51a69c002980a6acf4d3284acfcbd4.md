# First Sheet

# Object Orientated Programming

- So far have been doing structured programming and using methods to divide up large tasks.
- Java is more powerful than this and supports oo.
- This is the development process adopted by most of the software industry.

# A Review of Objects

- To review objects lets consider the example of a simple air traffic control system.
- A screen could have the individual flight numbers of planes displayed.
- Each plane can be an object which has its own identifier (flight num) a stored data eg num of passengers and flight path.

# Air Traffic Control (Count)

- The stored data is often referred to as the STATE of the object.
- In our case consider the data to be - plane's `x, y` and `z` coordinates and the plane type.
- External events modify the data Eg the plane changes the position.
- These events access or affect the objects held in the computer.
- This could result in new objects being created or old ones destroyed. The state of an object may also be changed or data retrieved.

# Example of State Changes

- A plane appears in the airspace - new object being created.
- A plane disappears from the airspace.
- The planes change position.

# Messages

- The way in which the object world is changed is through messages.
    - `BA264.newPos(12,444,567);`
    - `ReceiverObject.message`
    - the message comprises of a selector to identify the message to be sent and its arguments.
    - some messages do not have arguments.

# Closer look at 'new’

- When using a 'new' we are creating the object and running a constructor with no parameters. This is the default constructor.
- Often we want to specify the initial state of the object when it is created.
- This is achieved by using a method with the same name as class.

# More on constructors

- A method with the same name as a class.
- Their use is initialize the object i.e. set the initial instance variable values.
- Called when an object is created using new.
- By default java uses a zero parameter constructor which will create space for the instance variables and set their values to zero/null this can be redefined `OVERRIDDEN`.
- Your classes can have several constructors. They are identified by the number of parameters `OVERLOADED`.
- Constructors must be public there is no need use void since this is implied there is nowhere to return a value to.

# Network Programming

- The key package is [`java.net`](http://java.net/) which provides support for client/server development.
- The classes are in three categories.
- Web classes enable access to Web doc via their URLs. These classes are URL and `URLConnection`.
- Raw classes: `Scokect/ ServerSocket`, `Datagramsocket`, `InetAddress`. These provide stream-based `intertaces` to hosts on the internet. They enable you to develop protocols, connect to existing files and develop `Client/Server` applications.
- Extension Classes: `ContentHandler`, `URLStreaHandler`. They can be used to extend the web classes to cater for new document and content formats. Such as you need to handle a new graphics standard and write classes to interface to the existing web classes.