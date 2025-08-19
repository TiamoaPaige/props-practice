import React, { useState } from "react";
//Greeting card should:
function GreetingCard({name,generateGreeting}){
  // Receive props including a name and a function.
  // Stores the generated message using state.

  const [message,setMessage]=useState('')
  // Uses the passed-in function to generate the custom message based on the name.

  const renderMessage = () => {
    setMessage(generateGreeting(name));
  };
  // Use the setter function to update the message variable by calling the function you passed through with the name.

return(
  <div className='card'>
    {/* // Includes a button that, when clicked, triggers the function and updates the message. */}
    <button onClick={renderMessage}>Click for Welcome Message</button>
    {/* // Displays the message on the screen only after the button is clicked. */}

    <p>{message}</p>
  </div>
)
}
export default GreetingCard;








