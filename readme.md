
syllabus:-

1.HTML (STURCTURING THE WEBSITE)
2.CSS (styling the web pages)
     Bootstrap(light weight framework)
     Tailwind(light weight framework)
3.Javascript(building logic  / function)     
    react js(library of js)
    next js(framework of react js)

BACKEND part:-

4.Node Js
     Express Js(framework)

5.MongoDB   
     Mongoose(framework)  

6.restFul API integration
7.Authentication and Authorization

AI:-

8.basic LLM'S model(large language model)
9.prompt Engineering
10.chatgpt/open AI/gemini..etc
11.AI chatbot

Deploymemnt and Devops part:-

12.hosting in vercel,render like cloud platform
13.use Docker /AWS for deployment and pipeline

capstone project:-

14.build end-to-end MERN Stack project
15.AI integration with MERN 

HTML :-
-> HTML Stands for hyper text markup language.

->it is used for sturcturing the websites.

->html is markup language beacuse html contain the skeleton stucture of the web page 
 also it builts on tags so that why we tell them HTML is a markup languauge.

-> all the HTML written through some tag lines.

->

Head:-
-> in head tag we have some tag like <title>  and some meta elements.

-> <title> tag contains our website title in the title bar.

-> meta elements helps us to create responsive with screen size.

-> we also attached some external style sheet  link in the head tag.

Body:-

-> body contain all the page structure of a web page.

-> we can design and development all the things in that body part.

Heading :-

-> heading is major element in our html page.

-> there are 6 types of headers are there like h1 to h6.

-> <h1> is the bigger heading and <h6> is the smaller heading. (ctrl + / for comment out)

paragraph :-

-> paragraph play a major role to describe our data briefly.

-> it is denoted by a element <p>.

 Break :-

 -> it is used to break the line and creating a new line.

 -> it is denoted by <br>.

 -> it is a single tag.

 Horizontal Tag :-

 -> it is used for creating a horizontal line.

 -> it is denoted by <hr>.

 -> it is also a single tag.

 Image tag :-

 -> when we put a image in our website we just need a <img> tag for put our image.

 -> <img> is also a single tag.

 -> in that <img> tag we have some elements to configure our image in a right direction
    so we need some attributes.

-> attributes means it is an behaviour of an html element.

-> in<img> tag we some attributes like src(image source),alt,height,width.

Anchor Tag:-

-> it is used to attached some outside links in our web pages.

-> it contains two attributes like href(hyper refference) and target(open in a separate     page).target have two values _self (it opens in our own website)
                             _blank(open in another page).

-> it is denoted by <a>.

HTML formatting :-

-> to format our text in a proper way.

-> there are 10 types of formatting are present...
   1.<b>
   2.<i>
   3.<em> = emphasized the text
   4.<small> = smaller the text
   5.<ins> = inserted the text
   6.<del> = delete the text
   7.<mark> = marked the text
   8.<strong> = stronger the text
   9.<sup> = superscript the text
   10.<sub> = subscript the text 

   dt-22/06/26

HTML Table:-
-> As we draw a normal table to maintain our data so html provide a table 
   like structure .

-> <table> is the main tag of html table.

-> inside html table we have 
     <tr> table row
     <th> table heading
     <td> table data

sl no.   name   salary
1       rakesh  23000
2       ridhi   54000
3       sai     67000
4       ritesh  43000

HTML List tag:-

-> As our day to day life ,when we store some data inside a proper format 
   that we called our list of data.

-> HTML also provide a list to store some data inside it.

->in HTML there are two types of list
     1.unordered

-> when we store that data in an unorganized form that called our unordered list.

-> it is denoted as<ul>.

-> inside <ul> we have <li> tag.//list item

     2.ordered

-> when we store that data in an organized form that called ordered list.

-> it is denoted by <ol>.

-> inside <ol> tag we have also <li> tag.

Block level element and inline element in HTML:-

Block level element:-

-> a block level element always start on a new line and the browser automatically
   add some space before and after element.

-> a block level elements always takes up the full width available.

ex- <div>,<p>,<main>,<form>,<section> etc....

Inline element:-

-> an inline element does not starts with on a new line.

-> an inline element only takes up as much width as necessary.

ex-<span>,<label>,<button>,<sub>,<sup>,<br> etc....

Form in HTML:-

-> an HTML form is used to collect some user inputs for the data storage 
   purpose.

-> <form> tag is the main tag of HTML form.

-> inside <form> tag we have label and input tag for take the user
   input.

   there are some input tags like:-

   1.<input type="text">
   2.<input type="button">
   3.<input type="checkbox">
   4.<input type="color">
   5.<input type="date">
   6.<input type="email">
   7.<input type="password">
   9.<input type="file">
   10.<input type="hidden">
   11.<input type="image">
   12.<input type="month">
   13.<input type="number">
   14.<input type="radio">
   15.<input type="range">
   16.<input type="search">
   17<input type="submit">
   18.<input type="time">
   19.<input type="url">
   20.<input type="week">
   21.<input type="tel">


semantic tag in html :-

-> writting semantic markup means understanding the hierarchy of your content and how both are mechanism will work on a web browser.

-> most common semantic tags are:-
   1.header
   2.main
   3.nav
   4.section
   5.article
   6.aside
   7.footer

   CSS:-

-> CSS stands for cascadding style sheet.

-> basically it is used for styling and disgning our webpage.

-> CSS is not a progrraming language,it is a styling language.

syntax:-

selector{
    propoties:value;
}

ex:-

h1{
    color:red;
}

-> in the above example h1 is the selector,color is the propoties and red is the 
   value of propoties.

there are three types of CSS are present:-

   1.inline

-> we used inline CSS inside the tag name(1st priority among other css).

-> we can put our styling by creating a "style" attribute inside the tag.

   2.internal

-> we used internal css inside<head> tag,by creating a <style> tag inside it.

-> it is used many cases for small codebase.

   3.external

-> we used external css by creating a separate css file and link that 
   file in our HTML page.

-> we can link the external css file by <link> tag.

-> it is most popularly used bcz everyone wants to see the clean code so all files have to be separated.

dt-23/06/2026

Selector in css:-

-> we used css selector for selecting an html element for the shake of designing.

-> there are basically 5 types of selectors..
    1.ID Selector

-> id selector is a type of selector that used for unique design.

-> it is denoted by "#".
    2.class Selector

-> class selector is a type of selectorthat used for unique design.

-> it is denoted by "."  .


    3.universal Selector

-> universal is a type of selector that used for design whole html element in a single design.

-> it is denoted by "*".

    4.Element Selector

-> group selector is a type of selector that used for design single single element separately.

    5.group selector

-> group selector is a type of selector that used for design more than one element by        creating a group.

practice task:-

1.create a simple div with an id "box" .add some text context inside the div.set it is background color "blue".

2.create 3 heading with h1,h2,h3.give them all a class "heading" and set color of heading to "red".

propoties in css:-

1.color:red/blue etc....
2.background-color
3.text-align:left/right/center
4.text-decoration:underline/overline/line-through
5.font-weight:normal/bold/bolder/100/300 etc..
6.font-family:italic/san-sarif/roboto/cursive...
7.line-height:1/2/4/5 etc...
8.text-transform:uppercase/lowercase/capitalize

Box model in css:-

-> box model is used for properly placed the element in the right direction.

-> it measures all the size of that particular element and place them.

there are 5 types of box model :-
1.height
2.width
3.padding(left,right,top,buttom)
4.margin(left,right,top,buttom)
5.border(border-radius)

Display propoties in css:-

-> we used diplay propoties to showcase our element in a proper form to diplay.

-> there are 4 types of display properties:-

1.diplay-inline
->takes only space required by the element.

2.display-block
->takes full space available in width.

3.display-inline-block
->similar to display-inline but difference is that when we apply padding over here.

4.display-none
->to remove element form the document flow.(none-nothing).

dt-25/06/2026

Flex-Box in CSS:-

-> We can use flex-box to create one dimentional designn in a single page.
-> flex-box have some properties like..

1. display:flex;
2. flex-direction: row/row-reverse/column/column-reverse
3. justify-content: center/space-between/space-evenly/space-around'
4. align-item : center/top/buttom
5. flex-wrap: wrap/no-wrap

Grid-layout in css:-

-> css grid-layout is a two dimensional layout system for the web.

-> A grid is a collection of horizonatal and vertical lines creating a pattern against which we can line up our design element .

-> some imp. propoties of grid-layout 

1.dispaly:grid;
2.grid-templet-column:repeat(4,1fr)/100 200 300;
3.grid-gap:20px/30ps etc.
4.grid-auto-rows:100px /200px etc.

css unit:-

-> basically there are multiple units in css but we will disc uss some imp. units.

1.px(pixel)-fixed

2.%-percentage fully depends upon their parent element

3.vh(viewport height) & vw(viewport width)-it will increase or decrease their as per the screen size.

4.vmax(viewport maximum)-if the screen sized can be squized to a phone screen so our content can be small so it break that and create a new line of content.

5.em & erm (root units of css)- we can handle all the tag by a root element /tag so that it would be feasible for our content. 1rem=16px

dt-26/06/2026

position property in css:-

-> the position property specify the type of positionong method used for an element.

-> there are 5types of position property

1.static  -static value /default value (not change their position)

2.relative - the element is positioned relative to it's normal position

3.absolute - the element is positioned relative to it's ancestor.

4.fixed - the element is positioned relative to the browser window.

5.sticky - the element is positioned relative based on the user scroll position.

Animation in css:-

-> Animation (transition) :-to change the state of an object

-> transition enables us to define the transition between two stste of an element.

->some imp. properties are...

1.transition-property:property you want to transtion (font-size,color,bg color).

2.transition-duration:2s/3s/54s

3.transition-timing-function:ease-in/ease-out/ease-in-out/linear/steps(4)..

4.transition-delay:2s/3s/4s...

-> transition shorthand(propert name/duration/timing-function/delay)

  ex: font-size 2s ease-in 5s;

Animation(transform):-

it is used to apply 2D and 3D transformation.

1.transform(Rotate)->
   -transform:rotate(45deg/90deg etc..)
   -rotate:45deg;
   -rotateX:45deg;
   -rotateY:45deg;
   -rotateZ:45deg;

2.Transform(scale)->

   -transform:scale(2/3  etc..)
   -transform:scale(1,2)
   -transform:scaleX(0.5)
   -transform:scaleY(0.5)

3.Transform:(skew):-

   -transform:skew(45deg);
   -transform:skewX(45deg);
   -transform:skewY(45deg);
   -transform:skewZ(45deg);

   Animation keyframe:-

-> it is a special css rules that define the different stages of an animation over the time.

syntax:-
   @keyframe spinScale{
      0%{
         transform:rotate(0deg) scale(1)
      }
      50%{
          transform:rotate(180deg) scale(1.5)
      }
      100%{
          transform:rotate(360deg) scale(2)
      }
   }

in keyframes the propoties are:-
 -animation-duration
 -animation-timing-function
 -animation-delay
 -animation-iteration-count
 -animation-direction

 -> @keyframes is the heart of animation.


JAVASCRIPT:-

-> javascript is used for building logics of a webpage.

-> js is a highlevel programming language used in both client side(frontend) as well as server side(backend).

-> js comes from echma script so we see the latest version of js in terms of echma script.

-> the latest version of js is ES16.

-> Node js is the runtime environment of js.

variable in javascript:-

-> variable is a container to store digital data inside it.

->in js three types of variable are there..

1.var

-> var is a type of variable which is used for changing the variable in later stage.

-> var used in older browser now in these days we will donot use the var most of the cases.

2.let

-> let is a type of variable which is also used for changing the variable the variable value in later stage.

-> let is a block function scope/scope so we have been used let most of the class.

3.const

-> const is a type of variable which is  used

rules for creating variable name:-

-> variable names are case sensative "a" & "A" are different.

-> variables names are contain number,digits and underscore and special character is allowed.

-> only letter ,underscore or special characters(only $ and _) should be the 1st character only.

-> reserve words cannot be a variables name.

ex- for,while,var,let,console.....

datatypes in js:-

-> datatype is an attribute associated with a piece of data that tells computer system how to interpret its value.

-> in datatype used "typeof" operator to know what type of data it is.

->mainly in js there are two types of datatypes are there :-

1.primitive

- in  js there are 7 types of primitive datatype are there:

   1.number - Number are the type of datatype those it contain some numerical value.

   2.boolean - it contains true and false

   3.undefined - the data is not define

   4.null - nothing

   5.BigInt - big integer value

   6.string - sequence of characters

   7.symnbol - in symbol we got one symbol of more than one value.

2.reference/non-primitive datatype

->in non-primitive datatype are the type of datatype which can hold multiple element in a single frame.

->there are 3 types of reference datatypes are there..

1.Array

-> array is a collection of similar type of data that store in  contigious memory location .

2.Object

-> object is reference datatype where we can store more than one element in a single frame.
-> mainly objects are working on (key:value)

ex-
   let hari={
      "name"="malaya",
      "phone-number"=8249048994,
      "address"="balasore"
   }
3.Function

3. function-

   - is a block of code that perform specific task.
   - function reduced code complexity, time and space complexity.
   - syntax-

   function creation-
   function my_schedule()
   {

   console.log("i wkw up at 5 am")
   console.log("then take a good shower")
   console.log("eat breakfast with cup of tea")
   }

   function calling-

   - my-schedule()
   - my-schedule()


operator in js:-

- operator are key features to do some task or operate some task.
- ex-A+B
- in the above example A & B are the operand & "+" sign is our operator.
- in javascript , there are 5 types of operator are there...


1.Arithmatic operator (+,-,*/,%,**)

2.asignment operator (=,+=,-=,*=,/=)

3.comparision operator(==,!=,===,<,>,<=,>=)

4.logical operator(&&,||,!)

5.unary operator(++,--) increment and decrement

conditional statement:-

-> to implements some condition in the code.

->there three types of conditional statement are there:
   1.if condition

   -> if condition is true then statement is true
   if(condition)
   {
      statement
   }

   2.if-else condition

   
   3.if-elif condition

Loop in js:-

->loops are used execute a peice of code again and again.

->there are 5types of loop
   1.for loop
   2.while loop
    
   3.do-while loop
   
   initialization
   do{
      statement;
      updation;
   }

   while(condition)
   4.for-in loop
   5.for-of loop 

String in js:-

-> basically string is a sequence of character used to represent text.

->create a string -> let str="web bocket".

-> we calculate  the string length->str.length property.

-> wer calculate the string index-> str[0],str[1],str[2] etc...

string literals and interpolation ->

string literals:-

-> it is a way to have embedded expression in string.

-> bit is denoted by symbol `` .

string interpolation:-

-> to create a string by doing substitution of placeholder.

-> string text $ string text.

escape symbol in string:-

   1.\n - is new line
   2.\t - is new tab

   string method:-

   1.str.toUppercase()
   2.str.toLowercase()
   3.str.trim()
   4.str.slice(start,(end-1))
   5.str.conct(str2)
   6.str.repalce(oldval,newval)
   7.str.repalceAll(oldval,newval)
   8.str.charAt(idx)

Array in js:-

-> array is a collection of similar items .

-> ex- arr=["iron man","bat man","spyder man"]

-> array index starts from "0".
->indexing of array arr[0],arr[1] etc.

looping over an array->
-> loop - iteration

syntax=

for(let i=0;i<arr.length;i++)

methods of array:-

   1.push()
   2.pop()
   3.toString() - convert array to string

   4.concat() - concat the array

   5.unshift() - add the element to the starting of an array

   6.shift() - remove the element to the starting of an array

   7.slice() - return a piece of array

   8.splice() - change original array(index,remove,replace)

  1. //for a given array with marks of student78,90,54,32,98,25,70
   //find the avg mark of student

   2.5items=789,543,590,432,489

function:-

->it is a block of code that perform specific task ,can be be invoked or call whenever we want

ex-(in-build function)

1.console.log("hello")-.here .log() is an in-build function.
2.toUppercase() is an in-build function.
3.push() is an in-build function.

-> there are 2types of function js 
   1.normal function
      i.type A function

      function creation:-

      function function_name(){
         //statement
      }
      function calling:-

      function_calling()

      ii.type B function

      function creation:-

         function function_name(para_1,para_2){
         //statement
      }
      function calling:-

      function_calling(arg1,arg2)

   2.Arrow function

-> it is a compact way of writting a function .

-> it uses map() function to retrive the backend data,filter()
function for filterise our data etc...

   function creation:-

   const/let/var function_name=(para_1,para_2)=>{
      //statement
   }

   function calling:-

   function_name(arg1,arg2)

   ex-function sum(a,b){
      return a+b
   }
   sum(2,3)

   const sum=(a,b)=>{
      return a+b
   }
   sum(2,3)

Map():-

->create new array with result of some operation .the value it is callback return are used to form a new array.
  normally we create new array by calling the function in every element.

->map does not change the original array.

->it does not execute the function for empty array.

->
Syntax-

arr.map(callbackFunction (value,index.array))

Filter method/function in js:-

-> create a new array of element that gives true for a condition/filterization.

-> ex all given array in the given digits.

let newArr=arr.filter((val) => {
   return val%2==0;
})

for Each loop in array:-

-> arr.forEach(callbackFunction)

-> callbackFunction-> it is a function to execute for each element in the array.

-> callbackFunction is a function that passed as an argument of another function.

Advance js:-


1.DOM in js:-

-> DOM stands for document object model.

-> when a webpage is loaded,the browser create a document object model of that page.

-> the html dom model is constructed as tree like structure.

 windows-> document -> HTML -> head -> meta tags& title
                            -> body -> h1, h2, img etc...

Why we used DOM in js:-

-> js can change all the html element in the page.

-> js can create ,delete or edit any html page directly through DOM.

-> js can also access CSS styling directly.

window object:-

-> the window object represents an open window in a browser.

-> it is a browser object and it automatically created by browser.

-> it is also a global object with lots of propoties and methods.

DOM manipulation:-

1.selecting with id ->document.getElementById("myId")

2.selecting with class -> document.getElementsByClassName("myclass")

3.selecting with tag -> document.getElementsByTagName("h1")

4.Query selector -> 
   
     - document.querySelector("id/class/tag")
     - document.querySelectorAll("id/class/tag")

5.Attribute ->

      - getAttribute(attr) -> to get the attribute value

      - setAttribute(attr,value) -> to set the attribute value

6.insert element-> 

      - node.append (element) -> add at the end of the node (inside)

      - node.prepend (element) -> add at the starts of the node (inside)

      - node.after (element) -> adds after the node (outside)

      - node.before (element) -> adds before the node (outside)

7.Delete element:-

    - node.remove(element)


Event in javascript:-

-> the change in state of an object is known as Event.

-> some famous events are:-

1.mouse Events(onclick,ondbclick,onmouseover)

2.keyboard Events(keypress,keyUp,keyDown)

3.form Events(submit)

4.print Events

Event handling :-

-> syntax:-
node.event =()=>{
   //handle here
}

Event object:-

-> it is a special object that has details about the event.

-> all event handler have access to the event objects propoties and method.

-> syntax:-

node.event = (e) =>{
   //handle here
}

-> in methods youn can get -> e.target,e.type etc...

practice task:-

synchronous in js:-

Synchronous :-
- it means the code runs in a particular sequence of instruction give in the program.
- Each instruction waits for the privious instruction to complete it's execution.
ex.
console.log("one")
console.log("two")
console.log("three")

output -> one two three

Asynchronous :-

-> due to synchronous programming ,sometimes imp instruction get blocked due to some privious instruction ,which causes delay in the UI.

-> asynchronous code execution allows to execute next instruction immedeately and doesnot block the flow.

ex.
console.log("one")
console.log("two")
setTimeout(()=>{
   console.log("three)
},4000)
console.log("four")
console.log("five")
o/p-> 1,2,4,5,....3

callback in javascript:-

-> a callback function which passed as an argument of another function.

 callback hell:-
 -> it is a nested callback stacked below one after another forming a pyramid structure.

 -> this style of prograaming becomes difficult to understand and manage.

 promise in js:-

 -> it is a solution of callback hell .

 syntax:-
 let promise=new Promise(resolve,reject)=>{
   //statemnt
 }

-> a javascript promise object can  be -

1.pending - the result is undefined

2.resolved - the result is a value(fullfilled)

3.reject -> the result is an error

-> promise.then((res)=>{

})

-> promise.catch((err)=>{

})

Async and Await in js:-

-> async function always return  a promise .

syntax - 

async function myFun(){

}

note -
await pause the execution of its surrounding async function untill the promise is settled

ex-


API handling/fetch API:-

-> the fetch API provides an interface for fetching data.

-> it uses request and response object.

-> the Factch() method is used to fetch a data.

syntax:-

let demo=fetch(url)

statuscode of Node js:-

- 200 ->ok
- 201 ->created
- 202 ->accepted
- 300 ->multiple choice
- 302 ->found
- 400 -> bad request
- 402 -> payment required
- 404 -> not found
- 406 -> not accept
- 408 -> request timeout
- 500 -> internal server error
- 502 -> bad gateway
- 504 -> gateway timeout


react JS:-

-> react js is a frontend js library.

->react was developed by facebook by software engineering jordan walke.

-> react is also known as react js or ReactJS.

-> basically react is a tool for building UI components.

NPX :-
-> NPX Stands for node package execute.

-> purpose - it is an npm package runner bundled automatically with npm.

-> function - it allows you to run and execute javascript package directly from the npm, without needing to install them permanently.

-> storage - it download the package to temporary cache memory, execute the command and clear it up right after.

NPM :-

-> npm stands for node package manager.

-> purpose - it is the default package manager for node js.

-> function - it installs, updates and deletes js packages and dependencies for our project.

-> storage - it saves package permanently either locally inside our project's "node modules " folder or globally on our system.

React js history:-

-> latest nversion of react js is 19.2.7  .

-> initial release to the public was in july 2013.

-> react Js was 1st used in 2011 for facebook's newsfeed features.

-> initialy react gained lots of hate for the mix of js+html , but in later stage or now these days 45% of software developer used react js as the core library for software development.

-> "jsx" is the extention of react js.

-> jsx stands for javascript xML means js+html.
-------------------------------------------------------------------------------------------------------------
when  u r installing react ,it will have multiple way to install and setup but there are 2 common way that we are using react js is -

1.CRA (CREATE-REACT-APP)

2.VITE(fastest)

file structure of a react js folder ->

1.README.md ->

-> we will use reade.md for write some description or outline of our project.

2.package.json-> 

-> it will keep scripts,versions details and dependency of our project.

3. package-lock.json->

-> it basically store dependecy of package.json file.

4. .gitignore->

-> files and folder ignored by git tracking....

5.src(source folder) ->

-> it is the main source folder where we can create file and write code in it.

6.public ->
  public is used to take our website logo that show publically and wee can store images and videos in that public folder by creating separate separate folder.

7. node_modules -> 

auto manages  external dependecies that need for execute the project and we can say it is the god father.

react boiler print code - RAFCE - REACT ARROW FUNCTIONAL COMPONENT EXPRESSION
                          RFCE - REACT FUNCTIONAL COMPONENT EXPRESSION