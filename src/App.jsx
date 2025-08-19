import ProfileCard from './components/ProfileCard';
import ProductCard from './components/ProductCard';
import GreetingCard from './components/GreetingCard';

function App() {
  // Data for ProfileCard section
  const profiles = [
    {
      name: 'Annie',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      bio: 'Frontend Developer',
    },
    {
      name: 'Carlos',
      image: 'https://randomuser.me/api/portraits/men/73.jpg',
      bio: 'UX Designer',
    },
    {
      name: 'Luna',
      image: 'https://randomuser.me/api/portraits/women/41.jpg',
      bio: 'Project Manager',
    },
  ];

  // Data for ProductCard section
  const products = [
    {
      name: 'Notebook',
      price: '$5',
      image:
        'https://images.pexels.com/photos/163185/old-retro-antique-vintage-163185.jpeg',
      inStock: true,
    },
    {
      name: 'Pen',
      price: '$1',
      image:
        'https://images.pexels.com/photos/5594347/pexels-photo-5594347.jpeg',
      inStock: false,
    },
    {
      name: 'Backpack',
      price: '$40',
      image:
        'https://images.pexels.com/photos/3731256/pexels-photo-3731256.jpeg',
      inStock: true,
    },
  ];

  // Function for GreetingCard
  function generateGreeting(name) {
    return `Hello, ${name}! Hope you're having a great day!`;
  }

  return (
    <>
      <h2>Profile Cards</h2>
      <section className="container">
        
        {/* Map over the list of profiles, and for each item in the array, render a profile card */}
        {profiles.map((profile,index) => (
          <ProfileCard
        key={index}
        name={profile.name}
        image={profile.image}
        bio={profile.bio}
        />
        ))}
      </section>

      <h2>Product Cards</h2>
      <section className="container">
        {/* Map over the list of products, and for each item in the array, render a product card */}
        {products.map((product,index)=>(
          <ProductCard 
          key={index}
          name={product.name}
          price={product.price}
          image={product.image}
          inStock={product.inStock}
          />
        ))}

          
      </section>

      <h2>Greeting Generator</h2>
      <section className="container">
        {/* BONUS: render GreetingCard here */}
        <GreetingCard name="Tiamoa" generateGreeting={generateGreeting} />
      </section>
    </>
  );
}

export default App;
