function TShirtCard(props) {

   return (
       <div className="productcard">
            
            <img src = {props.image} className="productimage" />
            
            <h3>{props.name}</h3>
            <p>{props.price}</p>
            <button onClick = 
            { () => props.sendingproduct(props.selectedproduct)}>
                Add to cart
            </button>
       </div>
   );
}

export default TShirtCard;