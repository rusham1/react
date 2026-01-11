function food() {
    const food1="Orange";
    const food2="Apple";
    return (
        <div>
            <h2>Food Section</h2>
            <p>Welcome to the food section of the website.</p>
            <ul>
                <li>  Banana  </li>
                <li>{food1}</li>
                <li>{food2.toLowerCase()}</li>
            </ul>
        </div>
    );
}
export default food;