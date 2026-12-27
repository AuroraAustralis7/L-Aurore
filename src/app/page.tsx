import BlogsList from "../components/BlogsList";

// THIS IS THE HOME PAGE DESPITE BEING NAMED THE PAGE PAGE

export default function Home() {
  return (
    <>
      <div
        style={{
          display: "flex",
          alignSelf: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <h1>This is the website of AuroraAustralis7.</h1>
        <p>this is information about me. cool?</p>
        <BlogsList endpoint="/api/get_blogs" />
      </div>
    </>
  );
}
