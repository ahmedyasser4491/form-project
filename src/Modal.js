export default function Modal ({isVisible, errorMessage=null}) {
    if (isVisible) {
        return (
            <div class="modal">
                <div class= "modal-content">
                    <h1 style = {{color: errorMessage ? "red" : "green"}}>{errorMessage !== null ? errorMessage : "The Form Has Been Submitted Succesfully"}</h1>
                </div>
            </div>
        )
    } else {
        return (<></>)
    }
}