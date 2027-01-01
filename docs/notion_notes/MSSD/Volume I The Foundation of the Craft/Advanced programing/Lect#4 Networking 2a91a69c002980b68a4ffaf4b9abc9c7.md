# Lect#4 Networking

one of the most important reasons that Java is the premier language for network programming are the classes defined in the [`java.net`](http://java.net/) package.

It is important to emphasize that networking is a very large and at times complicated topic. It is not possible for this Notes to discuss all of the capabilities contained in [`java.net`](http://java.net/).

# Networking Basics

A `socket` identifies an endpoint in a network.

Sockets are at the foundation of modern networking because a socket allows a single computer to serve many different clients at once.

a `port`  is a numbered socket on a particular machine.

A `server` process is said to `listen` to a `port` until a `client` connects to it.

<aside>
💡

A server is allowed to accept multiple clients connected to the same port number, although each session is unique.

To manage multiple client connections, a server process must be multithreaded or have some other means of multiplexing the simultaneous I/O.

</aside>

Socket communication takes place via a protocol.

**`*Internet Protocol (IP)*`** is a low-level routing protocol that breaks data into small packets and sends them to an address across a network.

**`*Transmission Control Protocol (TCP)*`** is a higher-level protocol that manages to robustly string together these packets, sorting and retransmitting them as necessary to reliably transmit data.

**`*User Datagram Protocol (UDP)*`**, sits next to TCP and can be used directly to support fast, connectionless, unreliable transport of packets.

# The Networking Classes and Interfaces

### The classes contained in the [`java.net`](http://java.net/) package are shown here:

![Screenshot 2025-12-16 at 9.23.14 PM.png](Lect#4%20Networking/Screenshot_2025-12-16_at_9.23.14_PM.png)

![Screenshot 2025-12-16 at 9.23.36 PM.png](Lect#4%20Networking/Screenshot_2025-12-16_at_9.23.36_PM.png)

### The [`java.net`](http://java.net/) package’s interfaces are listed here:

![Screenshot 2025-12-16 at 9.24.35 PM.png](Lect#4%20Networking/Screenshot_2025-12-16_at_9.24.35_PM.png)

## `InetAddress`

The `InetAddress` class is used to encapsulate both the numerical IP address and the domain name for that address.

### Factory Methods

The `InetAddress` class has no visible constructors. To create an `InetAddress` object, you have
to use one of the available factory methods.

<aside>
💡

**`*Factory methods*`** are merely a convention whereby static methods in a class return an instance of that class.

</aside>

Three commonly used `InetAddress` factory methods are shown here:

```java
static InetAddress getLocalHost() throws UnknownHostException
static InetAddress getByName(String hostName) throws UnknownHostException
static InetAddress[] getAllByName(String hostName) throws UnknownHostException
static InetAddress getByAddress(byte[] ipv4OrIpv6) throws UnknownHostException
```

The following example prints the addresses and names of the local machine and two Internet web sites:

```java
// Demonstrate InetAddress.
import java.net.*;

class InetAddressTest {
	
	public static void main(String args[]) throws UnknownHostException {
		
		InetAddress Address = InetAddress.getLocalHost();
		System.out.println(Address);
		
		Address = InetAddress.getByName("www.HerbSchildt.com");
		System.out.println(Address);
		
		InetAddress SW[] = InetAddress.getAllByName("www.nba.com");
		
		for (int i=0; i<SW.length; i++)
		System.out.println(SW[i]);
	}
}
```

Here is the output produced by this program. (Of course, the output you see may be
slightly different.)

![Screenshot 2025-12-16 at 9.37.55 PM.png](Lect#4%20Networking/Screenshot_2025-12-16_at_9.37.55_PM.png)

### Instance Methods

The `InetAddress` class has several other methods, which can be used on the objects returned by the methods just discussed. Here are some of the more commonly used methods:

![Screenshot 2025-12-16 at 9.39.38 PM.png](Lect#4%20Networking/Screenshot_2025-12-16_at_9.39.38_PM.png)

![Screenshot 2025-12-16 at 9.40.01 PM.png](Lect#4%20Networking/Screenshot_2025-12-16_at_9.40.01_PM.png)

# TCP/IP Client Sockets

TCP/IP sockets are used to implement reliable, bidirectional, persistent, point-to-point, stream-based connections between hosts on the Internet.

There are two kinds of TCP sockets in Java. One is for servers, and the other is for clients.

The `ServerSocket` class is designed to be a "listener," which waits for clients to connect before doing anything.

The `Socket` class is for clients. It is designed to connect to server sockets and initiate protocol exchanges.

![Screenshot 2025-12-16 at 9.44.50 PM.png](Lect#4%20Networking/Screenshot_2025-12-16_at_9.44.50_PM.png)

Socket defines several instance methods.

![Screenshot 2025-12-16 at 9.45.25 PM.png](Lect#4%20Networking/Screenshot_2025-12-16_at_9.45.25_PM.png)

You can gain access to the input and output streams associated with a Socket by use of the `getInputStream( )` and `getOuptutStream( )` methods.

![Screenshot 2025-12-16 at 9.46.29 PM.png](Lect#4%20Networking/Screenshot_2025-12-16_at_9.46.29_PM.png)

here’s an example of server client program:

- Client Class

```java
/* A simple client with a single window, two textfields and buttons
The buttons: disconnect from the server, send the employee name in the textfield to the server
The server will send the email address which is shown in the second textfield.
*/
// Prof. Mahmoud Eljadid
import java.awt.*;
import java.awt.event.*;
import java.io.*;
import java.net.*;

public class Client extends Frame implements ActionListener {

    TextField userName, emailAddress;
    Button startProcessing, quit;

    InputStream is = null;
    OutputStream os = null;
    PrintWriter pw = null;
    BufferedReader br = null;
    Socket s;

    Client(String title) {
        super(title);
        userName = new TextField(10);
        emailAddress = new TextField(20);
        startProcessing = new Button("Start");
        quit = new Button("Quit");
        setLayout(new GridLayout(4, 1));
        add(new Label("User Name"));
        add(userName);
        add(new Label("Email Address"));
        add(emailAddress);
        add(startProcessing);
        add(quit);
        setSize(150, 300);
        setVisible(true);

        startProcessing.addActionListener(this);
        quit.addActionListener(this);

//Set up connection to the server on the loop back address
//and the same port number as the server is expecting

        try {
            s = new Socket("127.0.0.1", 2000);
            is = s.getInputStream();
            os = s.getOutputStream();

            pw = new PrintWriter(os, true);
            br = new BufferedReader(new InputStreamReader(is));
        } catch (IOException e) {
            System.out.println("Error connecting with the server " + e);
        }
    }

    public void actionPerformed(ActionEvent ae) {
        String buttonTest = ae.getActionCommand();
        String typeName;
        String receivedAddress;
        try {
            if (buttonTest.equals("Quit")) {
                pw.println("Existing from server");
                pw.println("Exit");
                is.close();
                os.close();
                pw.close();
                br.close();
                s.close();
                System.exit(0);
            }
            if (buttonTest.equals("Start")) {
                typeName = userName.getText();

//send to the server
                pw.println(typeName);

//Receive reply
                receivedAddress = br.readLine();

                emailAddress.setText(receivedAddress);
            }
        } catch (IOException e) {
            System.out.println("problem connecting  the server  to send/receive");
        }

    }

    public static void main(String[] args) {
        Client a = new Client("Client Example");
    }
}

```

- Server class

```java
// A sample server
// Prof. Mahmoud Eljadid

import java.io.*;
import java.util.*;
import java.net.*;

public class Server {

    public static void main(String args[]) {
        //Stream definition for connection
        InputStream is = null;
        OutputStream os = null;

        //writers and readers for communication
        PrintWriter pw = null;
        BufferedReader br = null;

        int connectionCount = 0;  // Count of Clients connecting
        String lineRead = "";      // String read from client
        Object o;                // Used for assessing Hashtable
        String reply = "";         // Reply to be sent to the Client

        System.out.println(" server starting ");

        //Set up the Hashtable
        Hashtable names = new Hashtable();
        names.put("Fred Smith", "F.Smith@cov.ac.uk");
        names.put("Joe Bloggs", "J.Bloggs@cov.ac.uk");
        System.out.println("Database done");

        //Establish server socket
        try {
            ServerSocket ss = new ServerSocket(2000);
            while (true) {
                Socket s = ss.accept();
                connectionCount++;
                is = s.getInputStream();
                os = s.getOutputStream();
                pw = new PrintWriter(os, true);
                br = new BufferedReader(new InputStreamReader(is));
                System.out.println("System set up");

                //Read and process names until the client tells the server
                //the service is no longer required.

                lineRead = "";
                while (true) {
                    lineRead = br.readLine();
                    if (lineRead.equals("Exit")) break;
                    o = names.get(lineRead);
                    if (o == null) reply = "User not known";
                    else reply = (String) o;
                    pw.println(reply);
                }

                pw.close();
                br.close();
                is.close();
                os.close();
                System.out.println("Closed down");
            }
        } catch (IOException e) {
            System.out.println("Trouple with connection" + e);
        }
    }
}
```

when executing the server then the client the following Results happens:

- on Server:

![Screenshot 2025-12-16 at 10.02.44 PM.png](Lect#4%20Networking/Screenshot_2025-12-16_at_10.02.44_PM.png)

- on Client:

![Screenshot 2025-12-16 at 10.02.00 PM.png](Lect#4%20Networking/Screenshot_2025-12-16_at_10.02.00_PM.png)

## MultiThreads Networking

However, this code cannot serve more than one client at a time, so we can modify the server to handle multiple threads, as shown below.

```java
// A Multi Thread Server
// Prof. Mahmoud Eljadid
// Edited by Ali Mohamed Al-Ghanay, 2025-11-05.
// Implemented Runnable interface for multithreading
import java.io.*;
import java.util.*;
import java.net.*;

public class Server implements Runnable{

   public static void main(String args[] ) {
       System.out.println(" server starting...");
       names = new Hashtable();
       names.put("Fred Smith","F.Smith@cov.ac.uk");
       names.put("Joe Bloggs","J.Bloggs@cov.ac.uk");
       names.put("علي الغناي", "a.al-ghanay@uot.edu.ly");
       names.put("محمد الزنتاني", "student1@example.com");
       names.put("أحمد الكيلاني", "student2@example.com");
       names.put("عبدالله المصراتي", "student3@example.com");
       names.put("خالد الدرسي", "student4@example.com");
       names.put("محمود الترهوني", "student5@example.com");
       names.put("طارق الورفلي", "student6@example.com");
       names.put("أنس العمامي", "student7@example.com");
       System.out.println("Database done");
       try{
           //Establish server socket
           ServerSocket ss = new ServerSocket(2000);
           while(true) {
               Socket s = ss.accept();
               new Thread(new Server(s)).start();
           }
       } catch (IOException e) {
           System.out.println("Error setting up server "+e);
       }
   }

   private static Hashtable names;
   private static int connectionCount=0;
   private Socket socket;

   public Server(Socket socket) {
       this.socket = socket;
   }

   @Override
   public void run() {
       PrintWriter  pw=null;
       InputStream  is=null;
       OutputStream  os=null;
       BufferedReader  br=null;
       String lineRead="";      // String read from Client
       Object o;                // Used for assessing Hashtable
       String reply="";         // Reply to be sent to the Client

       try {
           connectionCount++;
           System.out.println("count of connections:" + connectionCount);
           is=socket.getInputStream();
           os=socket.getOutputStream();
           pw=new PrintWriter(os,true);
           br=new BufferedReader(new InputStreamReader(is));
           System.out.println("Thread "+Thread.currentThread().getName()+" connected");
           //Read and thread names until the client tells the server
           //the thread is no longer required.
           lineRead="";
           while(true){
               lineRead=br.readLine();
               if(lineRead.equals("Exit")) break;
               o=names.get(lineRead);
               if(o==null)reply="User not known";
               else reply=(String)o;
               pw.println(reply);
           }
           pw.close();
           br.close();
           is.close();
           os.close();
           System.out.println("Closed down");
       } catch (IOException e) {
           System.out.println("Error setting up server "+e);
       }

   }
}
```

To test whether this works or not, in the main static method of the client class, we can simulate more than one client by creating more than one object of the client class, as follows:

![image.png](Lect#4%20Networking/image.png)

The output we get in the server console is:

![image.png](Lect#4%20Networking/image%201.png)

## URL

One of the most important aspects of the Web is that Tim Berners-Lee devised a scalable way to locate all of the resources of the Net. Once you can reliably name anything and everything, it becomes a very powerful paradigm. The Uniform Resource Locator (URL) does exactly that.

One commonly used form specifies the URL with a string that is identical to what you see displayed in a browser:

```java
URL(String urlSpecifier) throws MalformedURLException
URL(String protocolName, String hostName, int port, String path ) throws MalformedURLException
URL(String protocolName, String hostName, String path) throws MalformedURLException
URL(URL urlObj, String urlSpecifier) throws MalformedURLException
```

The following example creates a URL to a page on [HerbSchildt.com](http://herbschildt.com/) and then examines its properties:

```java
// Demonstrate URL.
import java.net.*;
class URLDemo {
	public static void main(String args[]) throws MalformedURLException {
		
		URL hp = new URL(http://www.HerbSchildt.com/WhatsNew");
		
		System.out.println("Protocol: " + hp.getProtocol());
		System.out.println("Port: " + hp.getPort());
		
		System.out.println("Host: " + hp.getHost());
		System.out.println("File: " + hp.getFile());
		System.out.println("Ext:" + hp.toExternalForm());
	}
}
```

![Screenshot 2025-12-16 at 10.25.34 PM.png](Lect#4%20Networking/Screenshot_2025-12-16_at_10.25.34_PM.png)

Notice that the port is –1; this means that a port was not explicitly set. Given a URL object, you can retrieve the data associated with it. To access the actual bits or content information of a URL, create a URLConnection object from it, using its openConnection( ) method, like this:

```java
urlc = url.openConnection()
```

openConnection( ) has the following general form:

```java
URLConnection openConnection( ) throws IOException
```

It returns a URLConnection object associated with the invoking URL object. Notice that it may throw an IOException.

## URLConnection

`URLConnection` is a general-purpose class for accessing the attributes of a remote resource. Once you make a connection to a remote server, you can use URLConnection to inspect the properties of the remote object before actually transporting it locally.

These attributes are exposed by the HTTP protocol specification and, as such, only make sense for URL objects that are using the HTTP protocol.
URLConnection defines several methods. Here is a sampling:

![Screenshot 2025-12-16 at 10.28.31 PM.png](Lect#4%20Networking/Screenshot_2025-12-16_at_10.28.31_PM.png)

The following example creates a `URLConnection` using the `openConnection( )` method of a `URL` object and then uses it to examine the document’s properties and content:

```java
class UCDemo {
	
	public static void main(String args[]) throws Exception {
		
		int c;
		URL hp = new URL(http://www.internic.net");
		URLConnection hpCon = hp.openConnection();
		
		// get date
		long d = hpCon.getDate();
		if(d==0) System.out.println("No date information.");
		else System.out.println("Date: " + new Date(d));
		
		// get content type
		System.out.println("Content-Type: " + hpCon.getContentType());
		
		// get expiration date
		d = hpCon.getExpiration();
		if(d==0) System.out.println("No expiration information.");
		else System.out.println("Expires: " + new Date(d));
		
		// get last-modified date
		d = hpCon.getLastModified();
		if(d==0) System.out.println("No last-modified information.");
		else System.out.println("Last-Modified: " + new Date(d));
		
		// get content length
		long len = hpCon.getContentLengthLong();
		if(len == -1) System.out.println("Content length unavailable.");
		else System.out.println("Content-Length: " + len);
		
		if(len != 0) {
			System.out.println("=== Content ===");
			InputStream input = hpCon.getInputStream();
			while (((c = input.read()) != -1)) {
				System.out.print((char) c);
			}
			input.close();
		} else {
			System.out.println("No content available.");
		}
	}
}
```

# Datagrams

***Datagrams*** are bundles of information passed between machines.

They are somewhat like a hard throw from a well-trained but blindfolded catcher to the third baseman.

Once the datagram has been released to its intended target, there is no assurance that it will arrive or even that someone will be there to catch it.

Likewise, when the datagram is received, there is no assurance that it hasn’t been damaged in transit or that whoever sent it is still there to receive a response.

## DatagramSocket

`*DatagramSocket*` is the mechanism used to send or receive.

```java
DatagramSocket() throws SocketException
DatagramSocket(int port) throws SocketException
DatagramSocket(int port, InetAddress ipAddress) throws SocketException
DatagramSocket(SocketAddress address) throws SocketException
```

## DatagramPackets

`*DatagramPacket*` object is the data container.

```java
DatagramPacket(byte data [ ], int size)
DatagramPacket(byte data [ ], int offset, int size)
DatagramPacket(byte data [ ], int size, InetAddress ipAddress, int port)
DatagramPacket(byte data [ ], int offset, int size, InetAddress ipAddress, int port)
```

## A Datagram Example

```java
// Demonstrate datagrams.
import java.net.*;
class WriteServer {
	public static int serverPort = 998;
	public static int clientPort = 999;
	public static int buffer_size = 1024;
	public static DatagramSocket ds;
	public static byte buffer[] = new byte[buffer_size];
public static void TheServer() throws Exception {
	int pos=0;
	while (true) {
		int c = System.in.read();
		switch (c) {
		case -1:
			System.out.println("Server Quits.");
ds.close();
return;
case '\r':
break;
case '\n':
ds.send(new DatagramPacket(buffer,pos,
InetAddress.getLocalHost(),clientPort));
pos=0;
break;
default:
buffer[pos++] = (byte) c;
}
}
}
public static void TheClient() throws Exception {
while(true) {
DatagramPacket p = new DatagramPacket(buffer, buffer.length);
ds.receive(p);
System.out.println(new String(p.getData(), 0, p.getLength()));
}
}
public static void main(String args[]) throws Exception {
if(args.length == 1) {
ds = new DatagramSocket(serverPort);
TheServer();
} else {
ds = new DatagramSocket(clientPort);
TheClient();
}
}
}
```

![telegram-cloud-photo-size-4-5956270211444968473-y.jpg](Lect#4%20Networking/telegram-cloud-photo-size-4-5956270211444968473-y.jpg)

## Digram Class Relationship