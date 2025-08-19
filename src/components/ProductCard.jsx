import React,{useState} from 'react';
// ProductCard should accept the product data as props
function ProductCard({name,price,image,inStock}){

  const [stockStatus ] = useState(inStock ?'In Stock': 'Sold Out');
return(
  
  <div className='card'>
<img src={image} alt={name} />
<h3>{name}</h3>
<p>{price}</p>
{/* //BONUS: Make the text for "In Stock" green, and the text for "Sold Out" red using a ternary statement and a useState variable */}
<p style={{color: inStock ? "green": "red"}}>{stockStatus}</p>
  </div>
)
}
export default ProductCard;


