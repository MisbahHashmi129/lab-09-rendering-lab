// This function runs on the server before rendering the page
export async function getServerSideProps() {
  // Fetch a random joke from the API on every request
  const res = await fetch('https://appspot.com');
  // Parse the fetched response into JSON format
  const joke = await res.json();

  // Pass the joke data as props to the page component
  return {
    props: {
      joke, // Pass joke as a prop to the component
    },
  };
}

// Component that receives the joke prop and renders the HTML
export default function SSRPage({ joke }) {
  return (
    <div>
      <h1>Server-Side Rendering (SSR)</h1>
      {/* Display the setup of the joke */}
      <p>{joke.setup}</p>
      {/* Display the punchline of the joke */}
      <p><strong>{joke.punchline}</strong></p>
    </div>
  );
}
