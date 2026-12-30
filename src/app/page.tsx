import { setSizeInCacheMap } from "next/dist/client/components/segment-cache/cache-map";
import BlogsList from "../components/BlogsList";
import styles from "./styles/Home.module.css";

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
        <img src="https://static.wikitide.net/thefireriseswikiwiki/0/08/PRC_xi_jinping_taiwan_win.png" />
        <p style={{ fontSize: "1ch" }}>
          {" "}
          ^above is a portrait of Xi Jinping from the hit HOI4 mod "The Fire
          Rises"
        </p>

        <div className={styles.divider_line}></div>

        <BlogsList endpoint="/api/get_blogs" />
      </div>
    </>
  );
}
