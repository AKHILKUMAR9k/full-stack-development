
function handleFormSubmit(event) {
    event.preventDefault();
    console.log("form was submitted");
}

export default function Form() {
    return (
        <form onSubmit={onClick={handleFormSubmit}}>
            <input placeholder="write something" />
            <button>Submit</button>
        </form>
    )
}