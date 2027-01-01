# Second Sheet

# Events

- Events allow us to develop user interfaces using buttons, sliders etc.
- They are quite easy to use certainly less painful than in many other languages.
- Event handling is carried out automatically in that the program continuously examines 'events' to see if they have occurred and then takes the appropriate action.
- What we have to do is define the event we wish to use and ask Java to act as a 'listener' to detect when the event has occurred.

# Introductory Graphics

- Graphics are quite easy to do in Java. There are many "methods" available.
- Window size can be defined in the HTML file
- Line Drawing:

```java
public void paint(Graphics g){
	( g.drawLine(0,0,100,100);
	}
```

# Other Drawing Methods

- `drawRectXtopLeft, YtopLeft, width,height);`
- `drawOval(XtopLeft, YtopLeft,width,height);`
- `diavrc(XtopLeft, YtopLeft, widih, height, startAngle, totalAngle);`
- `setBackground(Color.red);`
- `setColor(new Color(rval,gval bval));`

# Drawing a Polygon

`int exes[] = {34,67,45,23};`
`int whys[] = {45,78,34,67};`

`int pts = exes.length;` how may points 
`g.drawPolygon(exes,whys,pts);`
`g.fillPolygon(…);`

# Fonts

Java has a range of fonts available. However, you need to take care that the browser will understand them.

First you need to declare the font you want to use:

`Font f-new Font("TimesRoman", Font BOLD,24);`

Then use: `g.setFont(f):`

# The Applet loading Process

- When a browser encounters a web page with Java it loads the classes over the network and runs the applet using the browser's `bytecode` interpreter
- The applet is run by creating an instance of the applet Class.
- `public void paint()` we have seen is used to display data.
- There are several stages in an applet's opration:
    - `init()` -the applet is fist loaded.
    - `start()` - the reader is viewing the relevant page.
    - `stop()` - another page is viewed.
    - `destroy()` - to clean up the memory.

# Passing Parameters to Applets

```html
<APPLET CODE - "MyClass.class" WIDTH=300 HBIGHT-300>
	<PARAM NAME-size VALUE *36">
</APPLET>
```

- Parameters are passed to the applet when it is loaded.
- can be read by using the getParameter method.

```java
mySize = getParameter("size").
```

- This would normally be done as part of the `init()` method.

# Input of Numbers From a Textfield

- Inputting integers via a textfield by:
- `int number = Integer.parseInt(textFieldName.getTextO);`
- For real numbers the conversion of the string is a little more complicated:
`Float temp = Float.valueOf(floatFieldName.getText();`
`float value = temp. floatValue;`
- Conversions can also be done with double numbers (Use Double).