// const heading = React.createElement("h1", {}, "Hello world! from React")

// const root = ReactDOM.createRoot(document.getElementById("root"))

// root.render(heading)

const heading = React.createElement("h1",{},"hello world from react!")

const root = ReactDOM.createRoot(document.getElementById("root"))

root.render(heading)


/*
create this nested with using react
**************************
<div id="parent">
        <div id="child">
            <h1>Lorem ipsum dolor sit amet, consectetur adipisicing.</h1>
            <h2>Lorem ipsum dolor sit amet.</h2>
        </div>
        <div id="child2">
            <h1>Lorem ipsum dolor sit amet, consectetur adipisicing.</h1>
            <h2>Lorem ipsum dolor sit amet.</h2>
        </div>
    </div>
**************************
code below|
*/

const parent = React.createElement("div",{id:"parent"}, [
    React.createElement("div",{id:"child"},[
        React.createElement("h1",{},"i'm h1 tag"),
        React.createElement("h2",{},"i'm h2 tag")
    ]),
    React.createElement("div",{id:"child2"},[
        React.createElement("h1",{},"i'm h1 tag"),
        React.createElement("h2",{},"i'm h2 tag")
    ])
]);

const roott = ReactDOM.createRoot(document.getElementById("root"))

roott.render(parent)