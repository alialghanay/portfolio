# Lect#3 I/O, Collections and Other Topics.

# #1 I/O

## I/O Basics

aside from `print( )` and `println( )`, none of the I/O methods have been used significantly. The reason is simple:

- most real applications of Java are not text-based, console programs. Rather, they are either graphically oriented programs that rely on one of Java’s graphical user interface (GUI) frameworks.
- Java’s support for console I/O is limited and somewhat awkward to use—even in simple example programs. Text-based console I/O is just not that useful in real-world Java programming.
- Java does provide strong, flexible support for I/O as it relates to files and networks.

## Streams

A **`*stream*`** is an abstraction that either produces or consumes information.

<aside>
💡

an `input` stream can abstract many different kinds of input: from a disk file, a keyboard, or a network socket.

an `output` stream. may refer to the console, a disk file, or a network connection.

</aside>

Streams are a clean way to deal with input/output without having every part of your code understand the difference between a keyboard and a network.

Java implements streams within class hierarchies defined in the [`java.io`](http://java.io/) package.

> NOTE: In addition to the stream-based I/O defined in [`java.io`](http://java.io/), Java also provides buffer- and channel-based I/O, which is defined in `java.nio` and its sub-packages.
> 

## Byte Streams and Character Streams

Java defines two types of streams:

- **`*Byte streams*`** provide a convenient means for handling input and output of bytes.
- **`*Character streams`*** provide a convenient means for handling input and output of characters.

<aside>
💡

The original version of Java (Java 1.0) did not include character streams and, thus, all
I/O was byte-oriented. Character streams were added by Java 1.1, and certain byte oriented classes and methods were deprecated. Although old code that doesn’t use character streams is becoming increasingly rare

</aside>

An overview of both byte-oriented streams and character-oriented streams is presented
in the following sections.

### The Byte Stream Classes

Byte streams are defined by using two class hierarchies. At the top are two abstract classes:

- `InputStream` .
- `OutputStream` .

![Screenshot 2025-12-16 at 3.25.37 PM.png](Lect#3%20I%20O,%20Collections%20and%20Other%20Topics/Screenshot_2025-12-16_at_3.25.37_PM.png)

The abstract classes InputStream and OutputStream define several key methods thatthe other stream classes implement. Two of the most important are:

- `read( )` .
- `write( )` .

### The Character Stream Classes

Character streams are defined by using two class hierarchies. At the top are two abstract
classes:

- `Reader`.
- `Writer`.

These abstract classes handle Unicode character streams.

![Screenshot 2025-12-16 at 3.28.48 PM.png](Lect#3%20I%20O,%20Collections%20and%20Other%20Topics/Screenshot_2025-12-16_at_3.28.48_PM.png)

The abstract classes Reader and Writer define several key methods that the other stream classes implement. Two of the most important methods are:

- `read( )` .
- `write( )` .

### The Predefined Streams

Java automatically includes the **`java.lang`** package in every program.

Inside this package is the **`System`** class, which gives information about the computer and program environment.

The `System` class provides **three predefined streams** that are used for input and output:

- **System**
    - A class in java.lang
    - Manages system-level features
    - Contains predefined streams
- **System.in**
    - Standard input stream
    - Default source: **keyboard**
    - Type: **InputStream**
- **System.out**
    - Standard output stream
    - Default destination: **console**
    - Type: **PrintStream**
- **System.err**
    - Standard error stream
    - Default destination: **console**
    - Type: **PrintStream**
- **InputStream**
    - Byte-based input stream
    - Used by System.in
- **PrintStream**
    - Byte-based output stream
    - Used by System.out and System.err

These streams are **`public`, `static`, and `final`**, so they can be used anywhere in a program without creating a System object.

<aside>
💡

Although these streams are **byte streams**, they are often used to work with text, and Java allows converting them into **character-based streams** when needed.

</aside>

The following program uses read( ) to input and display the contents of a file that contains ASCII text. The name of the file is specified as a command-line argument.

### Reading and Writing Files

Two of the most often-used stream classes are FileInputStream and FileOutputStream, which create byte streams linked to files. To open a file, you simply create an object of one of these classes, specifying the name of the file as an argument to the constructor. Although both classes support additional constructors, the following are the forms that we will be using:

```java
FileInputStream(String fileName) throws FileNotFoundException
FileOutputStream(String fileName) throws FileNotFoundException
```

When you are done with a file, you must close it. This is done by calling the close( )
method, which is implemented by both FileInputStream and FileOutputStream. It is
shown here:

```java
void close( ) throws IOException
```

Closing a file releases the system resources allocated to the file, allowing them to be used by
another file. Failure to close a file can result in “memory leaks” because of unused resources remaining allocated.

To read from a file, you can use a version of read( ) that is defined within FileInputStream.
The one that we will use is shown here:

```java
int read( ) throws IOException
```

Each time that it is called, it reads a single byte from the file and returns the byte as an integer value. `read( )` `returns` `–1` when the end of the file is encountered. It can throw an
`IOException`.

The following program uses `read( )` to input and display the contents of a file that contains `ASCII` text.

The name of the file is specified as a command-line argument.

```java
/* Display a text file.
*  To use this program, specify the name
*  of the file that you want to see.
*  For example, to see a file called TEST.TXT,
*  use the following command line.
*  java ShowFile TEST.TXT
*/

import java.io.*;
class ShowFile {
	public static void main(String args[])
	{
		
		int i;
		FileInputStream fin;
		
		// First, confirm that a filename has been specified.
		if(args.length != 1) {
			System.out.println("Usage: ShowFile filename");
			return;
		}
		
		// Attempt to open the file.
		try {
			fin = new FileInputStream(args[0]);
		} catch(FileNotFoundException e) {
			System.out.println("Cannot Open File");
			return;
		}
		
		// At this point, the file is open and can be read.
		// The following reads characters until EOF is encountered.
		try {
			do {
				i = fin.read();
				if(i != -1) System.out.print((char) i);
			} while(i != -1);
		} catch(IOException e) {
			System.out.println("Error Reading File");
		} finally {
			// Close the file.
			try {
				fin.close();
			} catch(IOException e) {
				System.out.println("Error Closing File");
			}
		}
	
	}
}
```

To write to a file, you can use the `write( )` method defined by `FileOutputStream`. Its simplest form is shown here:

```java
void write(int byteval) throws IOException
```

This method writes the byte specified by `byteval` to the file. Although `byteval` is declared as an integer, only the low-order eight bits are written to the file. If an error occurs during writing, an `IOException` is thrown. The next example uses `write( )` to copy a file:

```java
/* Copy a file.
*  To use this program, specify the name
*  of the source file and the destination file.
*  For example, to copy a file called FIRST.TXT
*  to a file called SECOND.TXT, use the following
*  command line.
*  java CopyFile FIRST.TXT SECOND.TXT
*/

import java.io.*;

class CopyFile {
	public static void main(String args[]) throws IOException
	{
	
	int i;
	FileInputStream fin = null;
	FileOutputStream fout = null;
	
	// First, confirm that both files have been specified.
	if(args.length != 2) {
		System.out.println("Usage: CopyFile from to");
		return;
	}

	// Copy a File.
	try {
		// Attempt to open the files.
		fin = new FileInputStream(args[0]);
		fout = new FileOutputStream(args[1]);
		do {
		i = fin.read();
		if(i != -1) fout.write(i);
		} while(i != -1);
	} catch(IOException e) {
		System.out.println("I/O Error: " + e);
	} finally {
			try {
				if(fin != null) fin.close();
			} catch(IOException e2) {
				System.out.println("Error Closing Input File");
			}
			try {
				if(fout != null) fout.close();
			} catch(IOException e2) {
				System.out.println("Error Closing Output File");
			}
		}
	}
}
```

### Automatically Closing a File

Automatic resource management is based on an expanded form of the try statement. Here is its general form:

```java
try (resource-specification) {
	// use the resource
}
```

Here, **`*resource-specification*`** is a statement that declares and initializes a resource, such as a file stream.

- It consists of a variable declaration in which the variable is initialized with a reference to the object being managed.
- When the try block ends, the resource is automatically released.
- In the case of a file, this means that the file is automatically closed.

As a first example of automatically closing a file, here is a reworked version of the `ShowFile` program that uses it:

```java
/* This version of the ShowFile program uses a try-with-resources
*  statement to automatically close a file after it is no longer needed.
*  Note: This code requires JDK 7 or later.
*/
import java.io.*;

class ShowFile {
	public static void main(String args[])
	{
		int i;
		// First, confirm that a filename has been specified.
		if(args.length != 1) {
			System.out.println("Usage: ShowFile filename");
			return;
		}
		
		// The following code uses a try-with-resources statement to open
		// a file and then automatically close it when the try block is left.
		try(FileInputStream fin = new FileInputStream(args[0])) {
			do {
				i = fin.read();
				if(i != -1) System.out.print((char) i);
			} while(i != -1);
		} catch(FileNotFoundException e) {
			System.out.println("File Not Found.");
		} catch(IOException e) {
			System.out.println("An I/O Error Occurred");
		}
	}
}
```

he following program shows an example. It reworks the `CopyFile` program shown earlier so that it uses a single `try-with-resources` statement to manage both `fin` and `fout`.

```java
/* A version of CopyFile that uses try-with-resources.
*  It demonstrates two resources (in this case files) being
*  managed by a single try statement.
*/

import java.io.*;

class CopyFile {
	public static void main(String args[]) throws IOException
	{
		int i;
		
		// First, confirm that both files have been specified.
		if(args.length != 2) {
			System.out.println("Usage: CopyFile from to");
			return;
		}
		
		// Open and manage two files via the try statement.
		try (FileInputStream fin = new FileInputStream(args[0]);
			FileOutputStream fout = new FileOutputStream(args[1]))
		{
			do {
				i = fin.read();
				if(i != -1) fout.write(i);
			} while(i != -1);
		} catch(IOException e) {
			System.out.println("I/O Error: " + e);
		}
	}
}
```

## Serialization

**`*Serialization*`** is the process of writing the state of an object to a byte stream.

This is useful when you want to save the state of your program to a persistent storage area, such as a file.

<aside>
💡

`*Serialization*` is also needed to implement `*Remote Method Invocation*` (RMI). RMI allows a Java object on one machine to invoke a method of a Java object on a different machine.

</aside>

### Serializable

Only an object that implements the `*Serializable*` interface can be saved and restored by the serialization facilities. The `*Serializable*` interface defines no members. It is simply used to indicate that a class may be serialized. If a class is serializable, all of its subclasses are also serializable.

```java
class SomeClass implements Serializable {}
```

### ObjectOutputStream

The ObjectOutputStream class extends the OutputStream class and implements the ObjectOutput interface. It is responsible for writing objects to a stream. One constructor of this class is shown here:

```java
ObjectOutputStream(OutputStream outStream) throws IOException
```

![Screenshot 2026-01-17 at 6.31.58 PM.png](Lect#3%20I%20O,%20Collections%20and%20Other%20Topics/Screenshot_2026-01-17_at_6.31.58_PM.png)

### ObjectInputStream

The ObjectInputStream class extends the InputStream class and implements the ObjectInput interface. ObjectInputStream is responsible for reading objects from a stream. One constructor of this class is shown here:

```java
ObjectInputStream(InputStream inStream) throws IOException
```

![Screenshot 2026-01-17 at 6.32.58 PM.png](Lect#3%20I%20O,%20Collections%20and%20Other%20Topics/Screenshot_2026-01-17_at_6.32.58_PM.png)

![Screenshot 2026-01-17 at 6.33.27 PM.png](Lect#3%20I%20O,%20Collections%20and%20Other%20Topics/Screenshot_2026-01-17_at_6.33.27_PM.png)

```java
// A serialization demo.
// This program uses try-with-resources. It requires JDK 7 or later.
import java.io.*;
public class SerializationDemo {
	public static void main(String args[]) {
		
		// Object serialization
		try ( ObjectOutputStream objOStrm =
												new ObjectOutputStream(new FileOutputStream("serial")) )
		{
			MyClass object1 = new MyClass("Hello", -7, 2.7e10);
			System.out.println("object1: " + object1);
			
			objOStrm.writeObject(object1);
		}
		catch(IOException e) {
				System.out.println("Exception during serialization: " + e);
		}
		
		// Object deserialization
		try ( ObjectInputStream objIStrm =
													new ObjectInputStream(new FileInputStream("serial")) )
			MyClass object2 = (MyClass)objIStrm.readObject();
			
			System.out.println("object2: " + object2);
		}
		catch(Exception e) {
			System.out.println("Exception during deserialization: " + e);
		}
	}
}

class MyClass implements Serializable {
	
	String s;
	int i;
	double d;
	
	public MyClass(String s, int i, double d) {
		this.s = s;
		this.i = i;
		this.d = d;
	}
	
	public String toString() {
		return "s=" + s + "; i=" + i + "; d=" + d;
	}
}
```

![Screenshot 2026-01-17 at 6.38.12 PM.png](Lect#3%20I%20O,%20Collections%20and%20Other%20Topics/Screenshot_2026-01-17_at_6.38.12_PM.png)

# #2 The Collections Framework

## `java.util`

This important package contains a large assortment of classes and interfaces that support a broad range of functionality.

`java.util` has classes that generate pseudorandom numbers, manage date and time, observe
events, manipulate sets of bits, tokenize strings, and handle formatted data.

The `java.util` package also contains one of Java’s most powerful subsystems: the **`*Collections Framework*`**.

The **`*Collections Framework*`** is a sophisticated hierarchy of interfaces and classes that provide
state-of-the-art technology for managing groups of objects.

Because `java.util` contains a wide array of functionality, it is quite large. Here is a list of its top-level classes:

![Screenshot 2025-12-16 at 4.29.00 PM.png](Lect#3%20I%20O,%20Collections%20and%20Other%20Topics/Screenshot_2025-12-16_at_4.29.00_PM.png)

![Screenshot 2025-12-16 at 4.29.54 PM.png](Lect#3%20I%20O,%20Collections%20and%20Other%20Topics/Screenshot_2025-12-16_at_4.29.54_PM.png)

The interfaces defined by java.util are shown next:

![Screenshot 2025-12-16 at 4.30.50 PM.png](Lect#3%20I%20O,%20Collections%20and%20Other%20Topics/Screenshot_2025-12-16_at_4.30.50_PM.png)

<aside>
💡

**Because the `java.util` package and the `*Collections Framework*` are quite large, I will introduce only two classes mentioned by Prof. Aljadid.**

</aside>

### `Hashtable`

`Hashtable` was part of the original `java.util` and is a concrete implementation of a
Dictionary. However, with the advent of collections, `Hashtable` was reengineered to also
implement the Map interface.

Thus, `Hashtable` is integrated into the Collections Framework.

It is similar to `HashMap`, but is synchronized.

Like `HashMap`, `Hashtable` stores `key`/`value` pairs in a hash table.

However, neither `keys` nor `values` can be `null`.

When using a `Hashtable`, you specify an object that is used as a `key`, and the `value` that you want linked to that `key`.

The `key` is then hashed, and the resulting hash code is used as the index at which the `value` is stored within the table.
`Hashtable` was made generic by JDK 5. It is declared like this:

```java
class Hashtable<K, V>
```

Here, `K` specifies the type of `keys`, and `V` specifies the type of `values`.

A hash table can only store objects that override the `hashCode( )` and `equals( )` methods defined by `Object`. The `hashCode( )` method computes and returns the hash code for the object, while `equals( )` compares two objects. Fortunately, many of Java's built-in classes already implement the `hashCode( )` method. For example, the most common type of `Hashtable` uses a `String` object as the key—`String` implements both `hashCode( )` and `equals( )`.
The `Hashtable` constructors are shown here:

```java
Hashtable( )
Hashtable(int size)
Hashtable(int size, float fillRatio)
Hashtable(Map<? extends K, ? extends V> m)
```

1.  default constructor. 
2. hash table that has an initial `size` specified by `size`.
3. creates a hash table that has an initial `size` specified by `size` and a `fill ratio` specified by `fillRatio`. This ratio must be between `0.0` and `1.0`, and it determines how full the hash table can be before it is resized upward.
4. creates a hash table that is initialized with the elements in `m` .

<aside>
💡

**The default value of the `fillRatio` is `0.75`. When the number of elements becomes greater than the hash table’s capacity multiplied by its fill ratio, the table is rehashed.**

</aside>

![Screenshot 2025-12-16 at 4.54.42 PM.png](Lect#3%20I%20O,%20Collections%20and%20Other%20Topics/Screenshot_2025-12-16_at_4.54.42_PM.png)

The following example reworks the bank account program, shown earlier, so that it uses a `Hashtable` to store the names of bank depositors and their current balances:

```java
// Demonstrate a Hashtable.
import java.util.*;

class HTDemo {
    public static void main(String args[]) {
        Hashtable<String, Double> balance = new Hashtable<String, Double>();
        Enumeration<String> names;
        String str;
        double bal;
        
        balance.put("John Doe", 3434.34);
        balance.put("Tom Smith", 123.22);
        balance.put("Jane Baker", 1378.00);
        balance.put("Tod Hall", 99.22);
        balance.put("Ralph Smith", -19.08);
        
        // Show all balances in hashtable.
        names = balance.keys();
        while(names.hasMoreElements()) {
            str = names.nextElement();
            System.out.println(str + ": " + balance.get(str));
        }
        
        System.out.println();
        
        // Deposit 1,000 into John Doe's account.
        bal = balance.get("John Doe");
        balance.put("John Doe", bal + 1000);
        System.out.println("John Doe's new balance: " + balance.get("John Doe"));
    }
}
```

The output from this program is shown here:

![Screenshot 2025-12-16 at 4.59.34 PM.png](Lect#3%20I%20O,%20Collections%20and%20Other%20Topics/Screenshot_2025-12-16_at_4.59.34_PM.png)

One important point: like the map classes, `Hashtable` does not directly support iterators. The preceding program uses an enumeration to display the contents of `balance`. However, you can obtain set-views of the hash table, which allows the use of iterators. To do so, simply use one of the collection-view methods defined by `Map`, such as `entrySet( )` or `keySet( )`. For example, you can obtain a set-view of the keys and cycle through them using either an iterator or an enhanced for loop. Here is a reworked version of the program that shows this technique:

```java
// Use iterators with a Hashtable.
import java.util.*;

class HTDemo2 {
	public static void main(String args[]) {
		Hashtable<String, Double> balance = new Hashtable<String, Double>();
		String str;
		double bal;
		
		balance.put("John Doe", 3434.34);
		balance.put("Tom Smith", 123.22);
		balance.put("Jane Baker", 1378.00);
		balance.put("Tod Hall", 99.22);
		balance.put("Ralph Smith", -19.08);
		
		// Show all balances in hashtable.
		// First, get a set view of the keys.
		Set<String> set = balance.keySet();
		
		// Get an iterator.
		Iterator<String> itr = set.iterator();
		while(itr.hasNext()) {
			str = itr.next();
			System.out.println(str + ": " + balance.get(str));
		}
		
		System.out.println();
		
		// Deposit 1,000 into John Doe's account.
		bal = balance.get("John Doe");
		balance.put("John Doe", bal + 1000);
		System.out.println("John Doe's new balance: " + balance.get("John Doe"));
	}
}
```

### `Vector`

`Vector` implements a dynamic array. It is similar to `ArrayList`, but with two differences:

- `Vector` is `synchronized` .
- contains many legacy methods that duplicate the functionality of methods defined by the **`*Collections Framework*`**.

`Vector` was reengineered to extend `AbstractList` and to implement the `List` interface.

With the release of `JDK 5`, it was retrofitted for `generics` and reengineered to implement `iterable`. 

This means that Vector is fully compatible with collections, and a `Vector` can have its contents iterated by the enhanced for `loop`.

`Vector` is declared like this:

```java
class Vector<E>
```

Here, `E` specifies the type of element that will be stored.

Here are the `Vector` constructors:

```java
Vector( )
Vector(int size)
Vector(int size, int incr)
Vector(Collection<? extends E> c)
```

1. creates a default vector, which has an initial size of `10` .
2. creates a vector whose initial capacity is specified by `size`.
3. creates a vector whose initial capacity is specified by `size` and whose increment is specified by `incr` .
4.  creates a vector that contains the elements of collection `c`.

<aside>
💡

All vectors start with an initial capacity. After this initial capacity is reached, the next
time that you attempt to store an object in the vector, the vector automatically allocates
space for that object plus extra room for additional objects. By allocating more than just
the required memory, the vector reduces the number of allocations that must take place
as the vector grows. This reduction is important, because allocations are costly in terms of time. The amount of extra space allocated during each reallocation is determined by the increment that you specify when you create the vector. If you don’t specify an increment, the vector’s size is doubled by each allocation cycle.

</aside>

`Vector` defines these protected data members:

```java
int capacityIncrement;
int elementCount;
Object[ ] elementData;
```

![Screenshot 2025-12-16 at 5.20.22 PM.png](Lect#3%20I%20O,%20Collections%20and%20Other%20Topics/Screenshot_2025-12-16_at_5.20.22_PM.png)

![Screenshot 2025-12-16 at 5.20.46 PM.png](Lect#3%20I%20O,%20Collections%20and%20Other%20Topics/Screenshot_2025-12-16_at_5.20.46_PM.png)

The following program uses a vector to store various types of numeric objects. It demonstrates several of the legacy methods defined by `Vector`. It also demonstrates the `Enumeration` interface.

```java
// Demonstrate various Vector operations.
import java.util.*;

class VectorDemo {

    public static void main(String[] args) {
        // initial size is 3, increment is 2
        Vector<Integer> v = new Vector<Integer>(3, 2);

        System.out.println("Initial size: " + v.size());
        System.out.println("Initial capacity: " + v.capacity());

        // Adding elements
        v.addElement(1);
        v.addElement(2);
        v.addElement(3);
        v.addElement(4);
        System.out.println("Capacity after four additions: " + v.capacity());

        v.addElement(5);
        System.out.println("Current capacity: " + v.capacity());

        v.addElement(6);
        v.addElement(7);
        System.out.println("Current capacity: " + v.capacity());

        v.addElement(9);
        v.addElement(10);
        System.out.println("Current capacity: " + v.capacity());

        v.addElement(11);
        v.addElement(12);

        // Accessing first and last elements
        System.out.println("First element: " + v.firstElement());
        System.out.println("Last element: " + v.lastElement());

        // Checking if vector contains a value
        if (v.contains(3))
            System.out.println("Vector contains 3.");

        // Enumerate the elements in the vector
        Enumeration<Integer> vEnum = v.elements();
        System.out.println("\nElements in vector:");
        while (vEnum.hasMoreElements())
            System.out.print(vEnum.nextElement() + " ");
        System.out.println();
    }
}
```

![Screenshot 2025-12-16 at 5.27.13 PM.png](Lect#3%20I%20O,%20Collections%20and%20Other%20Topics/Screenshot_2025-12-16_at_5.27.13_PM.png)

---

# #3 More Utility Classes

## StringTokenizer

 The `*StringTokenizer*` class provides the first step in this parsing process, often called the `*lexer*` (lexical analyzer) or `*scanner*`. `*StringTokenizer*` implements the `*Enumeration*` interface. Therefore, given an input string, you can enumerate the individual tokens contained in it using StringTokenizer.

To use `*StringTokenizer*`, you specify an input string and a string that contains delimiters. Delimiters are characters that separate tokens. Each character in the delimiters string is considered a valid delimiter—for example, `*",;:"*` sets the delimiters to a comma, semicolon, and colon.

The default set of delimiters consists of the whitespace characters: space, tab, form feed, newline, and carriage return.

The `*StringTokenizer*` constructors are shown here:

```java
StringTokenizer(String str)
StringTokenizer(String str, String delimiters)
StringTokenizer(String str, String delimiters, boolean delimAsToken)
```

```java
// Demonstrate StringTokenizer.
import java.util.StringTokenizer;
class STDemo {

	static String in = "title=Java: The Complete Reference;" +
		"author=Schildt;" +
		"publisher=McGraw-Hill;" +
		"copyright=2014";
	
	public static void main(String args[]) {
		StringTokenizer st = new StringTokenizer(in, "=;");
		
		while(st.hasMoreTokens()) {
			String key = st.nextToken();
			String val = st.nextToken();
			System.out.println(key + "\t" + val);
		}
	}
}
```

![Screenshot 2026-01-17 at 7.37.48 PM.png](Lect#3%20I%20O,%20Collections%20and%20Other%20Topics/Screenshot_2026-01-17_at_7.37.48_PM.png)

![Screenshot 2026-01-17 at 7.38.23 PM.png](Lect#3%20I%20O,%20Collections%20and%20Other%20Topics/Screenshot_2026-01-17_at_7.38.23_PM.png)