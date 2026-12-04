export async function getStaticProps() {
  const res = await fetch('https://appspot.com');
  const joke = await res.json();

  return {
    props: {
      joke,
    },
    revalidate: 10, // Optional: Regenerate page every 10 seconds
  };
}

export default function SSGPage({ joke }) {
  return (
    <div>
      <h1>Static Site Generation (SSG)</h1>
      <p>{joke.setup}</p>
      <p><strong>{joke.punchline}</strong></p>
    </div>
  );
}
