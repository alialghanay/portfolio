# Lect#6 Remote Method Invocation

Remote Method Invocation (RMI) allows a Java object that executes on one machine to invoke a method of a Java object that executes on another machine. This is an important feature, because it allows you to build distributed applications. While a complete discussion of RMI is outside the scope of this book, the following simplified example describes the basic principles involved.

## How Does RMI Work?

All the objects you have used before this chapter are called local objects.

Local objects are accessible only within the local host. Objects that are accessible from a remote host are called remote objects.

For an object to be invoked remotely, it must be defined in a Java interface accessible to both the server and the client.

Furthermore, the interface must extend the `java.rmi.Remote` interface. Like the `java.io.Serializable` interface, `java.rmi.Remote` is a marker interface that contains no constants or methods.

It is used only to identify remote objects.

The key components of the RMI architecture are listed below:

- Server object interface: A sub-interface of `java.rmi.Remote` that defines the methods for the server object.
- Server class: A class that implements the remote object interface.
- Server object: An instance of the server class.
- RMI registry: A utility that registers remote objects and provides naming services for locating objects.
- Client program: A program that invokes the methods in the remote server object.
- Server stub: An object that resides on the client host and serves as a surrogate for
the remote server object.
- Server skeleton: An object that resides on the server host and communicates with
the stub and the actual server object.

![Screenshot 2025-12-17 at 10.10.06 AM.png](Lect#6%20Remote%20Method%20Invocation/Screenshot_2025-12-17_at_10.10.06_AM.png)

## Passing Parameters

When a client invokes a remote method with parameters, passing the parameters is handled by the stub and the skeleton. Obviously, invoking methods in a remote object on a server is very different from invoking methods in a local object on a client, since the remote object is in a different address space on a separate machine. Let us consider three types of parameters:

- **Primitive data types**
- **Local object types**
- **Remote object types**

## RMI Registry

You can use several overloaded static `getRegistry()` methods in the `LocateRegistry` class to return a reference to a `Registry`, as shown.
Once a `Registry` is obtained, you can bind an object with a unique name in the registry using the `bind` or `rebind` method or locate an object using the `lookup` method, as shown.

![Screenshot 2026-01-21 at 11.02.02 AM.png](Lect#6%20Remote%20Method%20Invocation/Screenshot_2026-01-21_at_11.02.02_AM.png)

The `LocateRegistry` class provides the methods for obtaining a registry on a host.

![Screenshot 2026-01-21 at 11.02.27 AM.png](Lect#6%20Remote%20Method%20Invocation/Screenshot_2026-01-21_at_11.02.27_AM.png)

The `Registry` class provides the methods for binding and obtaining references to remote objects in a remote object registry.

# A Simple Client/Server Application Using RMI

This section provides step-by-step directions for building a simple client/server application by using RMI. The server receives a request from a client, processes it, and returns a result. In this example, the request specifies two numbers. The server adds these together and returns the sum.

## Step One: Enter and Compile the Source Code

This application uses four source files.

### The first file, `AddServerIntf.java`,

defines the remote interface that is provided by the server. It contains one method that accepts two double
arguments and returns their sum. All remote interfaces must extend the **`*Remote interface*`**,
which is part of `java.rmi`. Remote defines no members. Its purpose is simply to indicate that
an interface uses remote methods. All remote methods can throw a `RemoteException`.

```java
import java.rmi.*;

public interface AddServerIntf extends Remote {
	double add(double d1, double d2) throws RemoteException;
}
```

### The second source file, `AddServerImpl.java`,

implements the remote interface. The implementation of the `add( )` method is straightforward. Remote objects typically extend `UnicastRemoteObject`, which provides functionality that is needed to make objects available from remote machines.

```java
import java.rmi.*;
import java.rmi.server.*;
public class AddServerImpl extends UnicastRemoteObject implements AddServerIntf {
	
	public AddServerImpl() throws RemoteException { }
	
	public double add(double d1, double d2) throws RemoteException {
		return d1 + d2;
	}
}
```

### The third source file, `AddServer.java`,

contains the main program for the server machine. Its primary function is to update the RMI registry on that machine. This is done by using the `rebind( )` method of the Naming class (found in `java.rmi`).

That method associates a name with an object reference.

- The first argument to the `rebind( )` method is a string that names the server as `AddServer`.
- Its second argument is a reference to an instance of `AddServerImpl`.

```java
import [java.net](http://java.net/).*;
import java.rmi.*;

public class AddServer {
	
	public static void main(String args[]) {
		
		try {
			AddServerIntf addServerImpl = new AddServerImpl();
			Naming.rebind("AddServer", addServerImpl);
		}
		catch(Exception e) {
			System.out.println("Exception: " + e);
		}
	}
}
```

### The fourth source file, `AddClient.java`,

implements the client side of this distributed application. `AddClient.java` requires three command-line arguments.

- The first is the IP address or name of the server machine.
- The second and third arguments are the two numbers that are to be summed.

The application begins by forming a string that follows the URL syntax.

This URL uses the rmi protocol. The string includes the IP address or name of the server and the string `AddServer`.

The program then invokes the `lookup( )` method of the Naming class.

This method accepts one argument, the rmi URL, and returns a reference to an object of type
`AddServerIntf`.

All remote method invocations can then be directed to this object.

The program continues by displaying its arguments and then invokes the remote `add( )` method.

The sum is returned from this method and is then printed.

```java
import java.rmi.*;

public class AddClient {
	
	public static void main(String args[]) {
		try {
			
			String addServerURL = "rmi://" + args[0] + "/AddServer";
			AddServerIntf addServerIntf = (AddServerIntf)Naming.lookup(addServerURL);
			
			System.out.println("The first number is: " + args[1]);
			double d1 = Double.valueOf(args[1]).doubleValue();
			
			System.out.println("The second number is: " + args[2]);
			double d2 = Double.valueOf(args[2]).doubleValue();
			
			System.out.println("The sum is: " + addServerIntf.add(d1, d2));
		} catch(Exception e) {
			System.out.println("Exception: " + e);
		}
	}
}
```

After you enter all the code, use `javac` to compile the four source files that you created.

### Step Two: Manually Generate a Stub if Required

In Java RMI, a **stub** is a client-side Java object that implements the same interface as the remote server. When a client calls a remote method, the call is actually handled by the stub, which prepares and sends the request to the remote machine.

Remote methods can accept simple data types or objects. If objects are passed, they must be **serialized**, including any objects they reference, and sent to the server. When a result is returned, the process is reversed using **deserialization**.

In older Java versions (before Java 5), stubs had to be generated manually using the **`rmic`** compiler. In modern Java versions, this step is automatic. In legacy systems, the command

`rmic AddServerImpl`

generates the stub class, and the `CLASSPATH` must include the current directory.

### Step Three: Install Files on the Client and Server Machines

Copy `AddClient.class`, `AddServerImpl_Stub.class` (if needed), and `AddServerIntf.class` to a directory on the client machine. Copy `AddServerIntf.class`, `AddServerImpl.class`, `AddServerImpl_Stub.class` (if needed), and `AddServer.class` to a directory on the server machine.

### Step Four: Start the RMI Registry on the Server Machine

The JDK provides a program called `rmiregistry`, which executes on the server machine. It maps names to object references. First, check that the `CLASSPATH` environment variable
includes the directory in which your files are located. Then, start the RMI Registry from the
command line, as shown here:

```powershell
start rmiregistry
```

When this command returns, you should see that a new window has been created. You need
to leave this window open until you are done experimenting with the RMI example.

### Step Five: Start the Server

The server code is started from the command line, as shown here:

```powershell
java AddServer
```

Recall that the `AddServer` code instantiates `AddServerImpl` and registers that object with
the name `AddServer`.

### Step Six: Start the Client

The `AddClient` software requires three arguments:

- the name or IP address of the server machine
- the two numbers that are to be summed together.

You may invoke it from the command line by using one of the two formats shown here:

```powershell
java AddClient server1 8 9
java AddClient 11.12.13.14 8 9
```

![Screenshot 2025-12-17 at 1.46.13 AM.png](Lect#6%20Remote%20Method%20Invocation/Screenshot_2025-12-17_at_1.46.13_AM.png)