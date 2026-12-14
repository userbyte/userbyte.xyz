import styles from "@/app/style/modules/pages/Default.module.css";

export default function Custom404Page() {
  return (
    <div
      className={styles.main}
      // style={{
      //   backgroundImage: "url(https://http.cat/404.jpg)",
      //   backgroundSize: "12em",
      //   backgroundPosition: "center",
      //   height: "60vh",
      // }}
    >
      <img
        style={{ width: "8em", height: "8em", imageRendering: "pixelated" }}
        src="/img/gif/capy/sad-loop.gif"
        alt="Sad capybara"
      />
      <p
        style={{
          fontSize: "2em",
          backgroundColor: "#000000",
          color: "#f7d730",
          padding: "0.2em 1.7em",
        }}
      >
        page not found
      </p>
      <img
        style={{ width: "22em", aspectRatio: "1/1" }}
        src="https://http.cat/404.jpg"
        alt="404 error image"
      />
    </div>
  );
}
