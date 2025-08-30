function handleClick(event) {
    console.log("Hello!");
    console.log(event);
}

function handleMouseOver() {
    console.log("bye!");
}

function handleDblClick() {
    console.log("you double clicked");
}

export default function Button() {
    return(
        <div>
            <button onClick={handleClick}>Click me!</button>
            <p onMouseOver={handleMouseOver}>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, dicta blanditiis pariatur dolorem minima numquam qui iusto minus optio illum magnam ducimus veritatis. Suscipit qui dolores sequi, quae odio placeat!
            </p>
            <button onDoubleClick={handleDblClick}>double click me!</button>

        </div>
    );
}