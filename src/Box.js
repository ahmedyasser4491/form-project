export default function Box (props) {
    return (
        <div className={"container-box"}>
            <div className={"box"}>
                <h4>{props.name}</h4>
                <hr></hr>
                <p>{props.paragraph}</p>
            </div>
            {props.children}
        </div>
    )
}