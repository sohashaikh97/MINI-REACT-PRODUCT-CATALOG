import { useState } from "react";
import "./App.css";
import TShirtCard from "./productcard";

function App() {

  const [cartitems, setcartitems] = useState ([]);

  const allproducts = 
  [
    {id: 1, name: "Marvel T-Shirt", 
    price: 20, image: "/images/marvel.jpg"},
    {id: 2, name: "Floral T-Shirt", price: 20,
      image: "/images/floral.jpg"
    },
    {id: 3, name: "Dora T-Shirt", price: 20,
      image: "/images/dora.jpg"
    },
    {id: 4, name: "Tom and Jerry T-Shirt", price: 20,
      image: "/images/tj.jpg"
    },
    {id: 5, name: "Looney Tunes T-Shirt", price: 20,
      image: "/images/lt.jpg"
    },
    {id: 6, name: "Spiderman T-Shirt", price: 20,
      image: "/images/sp.jpg"
    },
    {id: 7, name: "BatMan T-Shirt", price: 20,
      image: "/images/bm.jpg"
    },
    {id: 8, name: "Barbie T-Shirt", price: 20,
      image: "/images/barbie.jpg"
    },
    {id: 9, name: "Disney T-Shirt", price: 20,
      image: "/images/disney.jpg"
    }
    
  ];

 

  function sendproducttocart (selectedproduct){
    setcartitems ([...cartitems, selectedproduct]);
  }
    
    
    

return (
<div className="app"> 
      <header className="header">
        <h2>MINI <span>Store</span></h2>
        <button>Cart  ({cartitems.length}) </button>
      </header>
  
      <main className="catalog">
        <h1>Our Product</h1>
        <p>TSHIRT COLLECTION FOR KIDS</p>


        <div className="products">
            {allproducts.map(function(singleproduct){
                return (
                <TShirtCard 
                    key={singleproduct.id}
                    image={singleproduct.image}
                    name=  {singleproduct.name} 
                    price= {singleproduct.price}
              
                    sendingproduct = {sendproducttocart}
                    selectedproduct={singleproduct}
                />
                );
              }
            )}
        </div>


        {/*shopping cart section */}

        <section className="shoppingcart">
          <h2>Shopping <span>Cart</span></h2>


          {cartitems.map(function(singlecartproduct, index){
              
              return(
                  <div className="CartItem" key={index}>

                      <img src = {singlecartproduct.image} />

                      <div className="details">
                        <h4>{singlecartproduct.name}</h4>
                        <p>${singlecartproduct.price}</p>
                        <span>Your product has been added!</span>
                      </div>
                  </div>

              );
          })}
        </section>

      </main>
</div>
  );
}

export default App;