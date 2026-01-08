import { useEffect, useState } from "react";
import PageFooter from "../comps/PageFooter";
import PageHeader from "../comps/PageHeader";
import "../styles/globals.css";

export default function App({ Component, pageProps }) {
  const [user, setUser] = useState(null);
  const pageName = Component.name;

  useEffect(() => {
    const jwt = localStorage.getItem('jwt');
    if (jwt) {
      // Optionally fetch user details from Strapi
      // setUser(fetchedUserData);
      setUser({ loggedIn: true }); // Simple example
    }
  }, []);
  return (
    <div
      className={
        pageName == "ProjectPage" ? "flex flex-col h-screen max-h-screen" : ""
      }
    >
      <PageHeader fixed={pageName == "Home"} />
      <Component {...pageProps} />
      <PageFooter />
    </div>
  );
}
